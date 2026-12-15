# Scene Prompts — Course 01

## Human Instructor on Camera

- **Background:** Neutral (solid light color, no clutter)
- **Attire:** Professional but approachable (collared shirt, no lab coat)
- **Expression:** Smiling, calm, speaking at a relaxed pace
- **On-screen caption:** Optional — "Instructor: [Name]" (small, unobtrusive)

## Bettercap Modules Diagram (0:45–1:00)

- **Layout:** Horizontal flowchart
- **Flow:** Bettercap Console → [help] → [help net.recon] → [active] → [get iface.name] → [get iface.ipv4] → [net.recon] → [net.show] → [net.recon off]
- **Box style:** Light background, dark text, simple outline
- **Color palette:** Soft blues and grays only
- **Prohibited imagery:** No Wi-Fi icons, no packet diagrams, no capture-the-flag imagery

## Fictional Isolated Lab Topology (1:30–2:00, referenced throughout)

- **Diagram:** One laptop labeled "Kali Linux" → local switch (no internet cloud) → two fictional VMs labeled "lab-vm-1" and "lab-vm-2"
- **VM labels:** Placeholder only — no real hostnames, no real IPs
- **Connection style:** Dashed lines indicating local network only
- **Watermark (semi-transparent red):** "LOCAL NETWORK ONLY — AUTHORIZED LAB"
- **Prohibited elements:** No public internet, no Wi-Fi symbol, no WAN icon

## Fictional ARP-Table Diagram (1:30–2:15, referenced after net.recon on)

- **Structure:** Small table with 2 columns: "IP Address" and "MAC Address"
- **Sample row:** `10.0.0.1` ↔ `00:11:22:33:44:55`
- **Arrows:** Showing "ARP table maps IP → MAC"
- **Caption:** "net.recon reads this table — it does not send packets to populate it"
- **Prohibited data:** No real IP addresses, no real MAC addresses
- **Style:** Static, labeled, defensive in tone

## Defense Recap (4:15–4:45, on-screen graphic)

- **Layout:** Simple checklist / 3 bullet points
- **Bullet points:**
  1. "Monitor ARP table changes"
  2. "Use encrypted protocols (HTTPS/SSH)"
  3. "Segment networks to reduce exposure"
- **Additional text:** "Dynamic ARP Inspection (DAI) where supported"
- **Color palette:** Dark text on light background
- **Prohibited elements:** No red warning symbols except the "AUTHORIZED LAB ONLY" banner already mentioned

## Quiz Question Card (4:45–5:00, end card)

- **Format:** Centered card on screen
- **Text:** "Quiz Question" heading, multiple-choice options (A–D)
- **Correct answer highlight:** After response or in instructor's explanation block
- **Explanation text:** Spoken and/or on-screen breakdown of correct/incorrect options

---