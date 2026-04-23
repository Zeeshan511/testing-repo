import { updateJob } from './db';

const GMAIL_API_BASE = 'https://gmail.googleapis.com/gmail/v1/users/me';

/**
 * Helper to fetch with auth
 */
async function fetchWithAuth(url, accessToken) {
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    }
  });
  if (!response.ok) {
    throw new Error(`Gmail API error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

/**
 * Searches and scans recent emails for keywords related to jobs,
 * matches them with current applications, and updates status.
 */
export async function syncEmailsWithJobs(accessToken, userId, currentJobs) {
  if (!accessToken || !userId || !currentJobs || currentJobs.length === 0) {
    return { updatedCount: 0, updates: [] };
  }

  // We are looking for emails that might be invitations or rejections
  const query = encodeURIComponent('interview OR rejected OR rejection OR unfortunate OR "not moving forward" OR assessment');
  const url = `${GMAIL_API_BASE}/messages?q=${query}&maxResults=30`;
  
  const data = await fetchWithAuth(url, accessToken);
  
  if (!data.messages || data.messages.length === 0) {
    return { updatedCount: 0, updates: [] };
  }

  const updatesApplied = [];
  const processedCompanies = new Set(); // To avoid double updating a job in one sync

  // Fetch full details for these messages
  for (const msg of data.messages) {
    // Only fetch minimal format for speed, full format if we want exact body. Meta gives subject, sender and snippet.
    const messageUrl = `${GMAIL_API_BASE}/messages/${msg.id}?format=metadata&metadataHeaders=Subject&metadataHeaders=From`;
    const msgData = await fetchWithAuth(messageUrl, accessToken);
    
    const headers = msgData.payload?.headers || [];
    const subject = headers.find(h => h.name === 'Subject')?.value || '';
    const from = headers.find(h => h.name === 'From')?.value || '';
    const snippet = msgData.snippet || '';

    const combinedText = `${from} ${subject} ${snippet}`.toLowerCase();

    // Try to match this email to active applications
    for (const job of currentJobs) {
      if (processedCompanies.has(job.id)) continue;
      
      const companyName = job.company.toLowerCase();
      // Heuristic: If company name is in the sender name, subject, or snippet
      if (combinedText.includes(companyName)) {
        
        let newStatus = null;
        
        // Define strong reject keywords
        const rejectKeywords = ['unfortunately', 'not moving forward', 'other candidates', 'rejection', 'unable to offer'];
        // Define strong interview keywords
        const interviewKeywords = ['interview', 'schedule', 'availability', 'assessment', 'next steps'];

        const hasReject = rejectKeywords.some(kw => combinedText.includes(kw));
        const hasInterview = interviewKeywords.some(kw => combinedText.includes(kw));

        if (hasReject && hasInterview) {
          // Sometimes it says "Unfortunately we won't invite you to an interview"
          newStatus = 'Rejected';
        } else if (hasReject) {
          newStatus = 'Rejected';
        } else if (hasInterview) {
          newStatus = 'Interviewing';
        }

        // Only update if it makes sense. If it's already accepted or rejected, don't revert it.
        if (newStatus && job.status !== newStatus && job.status !== 'Offer' && job.status !== 'Accepted') {
          await updateJob(userId, job.id, { status: newStatus });
          updatesApplied.push({
            company: job.company,
            fromStatus: job.status,
            toStatus: newStatus
          });
          processedCompanies.add(job.id);
        }
      }
    }
  }

  return {
    updatedCount: updatesApplied.length,
    updates: updatesApplied
  };
}
