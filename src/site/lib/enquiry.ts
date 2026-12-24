import { ENQUIRY_ENDPOINT } from '../data/site';

/** Sends an enquiry form. Throws unless the pipeline accepted it, so callers never confirm a lost lead. */
export async function sendEnquiry(data: FormData) {
  const response = await fetch(ENQUIRY_ENDPOINT, { method: 'POST', body: data });
  if (!response.ok) throw new Error(`Enquiry rejected: ${response.status}`);
}
