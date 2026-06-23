// Central place to edit brand + contact details.
export const site = {
  brand: 'Lumen AI',
  // TODO: confirm the address you want enquiries to land in.
  email: 'team@lumenai.online',
  homepage: 'https://lumenai.online',
  location: 'Melbourne, Australia',
}

export type Tool = {
  name: string
  blurb: string
}

// Quieter "beyond websites" credibility strip — mostly for Upwork browsers.
export const tools: Tool[] = [
  {
    name: 'Automation Dashboard',
    blurb: 'A client-facing control panel for running and monitoring custom automations.',
  },
  {
    name: 'Lead Scraper',
    blurb: 'Google Maps + AI enrichment piped straight into a tidy Google Sheet.',
  },
  {
    name: 'Invoice Automation',
    blurb: 'Web form to branded PDF to a sent Gmail — fully hands-free.',
  },
  {
    name: 'Quit-Vaping App',
    blurb: 'A React Native habit-tracker, local-first with a cloud-ready sync seam.',
  },
  {
    name: 'Fathom Sync',
    blurb: 'Pulls call transcripts into local markdown plus an MCP server for Claude.',
  },
]
