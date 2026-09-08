// Service abstractions for API integration
// These stubs can be connected to a real backend later

export interface EnquiryFormData {
  parentName: string;
  studentName: string;
  phone: string;
  email: string;
  grade: string;
  message: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

// Submit an admission enquiry
export async function submitEnquiry(data: EnquiryFormData): Promise<{ success: boolean; message: string }> {
  // TODO: Connect to actual API endpoint
  // Example: const response = await fetch('/api/enquiry', { method: 'POST', body: JSON.stringify(data) });
  console.log("Enquiry submitted:", data);
  
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: "Thank you for your enquiry. We will get back to you soon!" });
    }, 1000);
  });
}

// Submit a contact form
export async function submitContact(data: ContactFormData): Promise<{ success: boolean; message: string }> {
  // TODO: Connect to actual API endpoint
  console.log("Contact form submitted:", data);
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: "Thank you for reaching out. We will respond shortly!" });
    }, 1000);
  });
}

// Fetch events (for future CMS integration)
export async function fetchEvents() {
  // TODO: Connect to CMS/API
  return [];
}

// Fetch gallery images (for future CMS integration)
export async function fetchGallery() {
  // TODO: Connect to CMS/API
  return [];
}
