// Source-based readings of work by the credited organizations and designers.
// Facts, interpretation, and evidence limits remain separate in both outputs.
export const SOURCE_DATE = "December 14, 2026";

export const PRINCIPLES = [
  { id: "relation", title: "Everything is in relation", description: "Design operates within interconnected systems; no element stands alone." },
  { id: "form", title: "Form is relational", description: "Form arises from interactions, not imposition. It is evidence of relationship." },
  { id: "aesthetics", title: "Aesthetics are conditions", description: "Beauty emerges from coherence, resonance, and rhythm across agents." },
  { id: "attunement", title: "Design is attunement", description: "The designer's role is to sense, adjust, and sustain dynamic equilibrium." },
  { id: "stories", title: "Systems are stories", description: "Every designed relation encodes a worldview; design reveals belief." },
  { id: "participation", title: "Participation precedes control", description: "Influence replaces mastery; co-creation replaces authorship." },
  { id: "feedback", title: "Feedback is intelligence", description: "Systems learn through reflection, error, and recalibration." },
  { id: "reality", title: "Relation is reality", description: "To design well is to make visible the invisible threads that bind experience." },
];

export const CASE_GROUPS = [
  { id: "recent-product", title: "Recent product design" },
  { id: "recent-brand", title: "Recent identity and brand design" },
  { id: "product", title: "Product systems" },
  { id: "brand", title: "Identity foundations" },
];

export const CASE_STUDIES = [
  {
    id: "framework-16", title: "Framework Laptop 16", year: "2024 deliveries; 2025 graphics upgrade", group: "recent-product", credit: "Framework",
    summary: "A later component remains useful to an earlier owner.",
    documented: "Framework documented the first customer deliveries in February 2024. In August 2025 it announced an RTX 5070 graphics module compatible with the original Laptop 16; a December 2025 company update confirmed availability. Replaceable input modules and an expansion bay give different components distinct upgrade paths.",
    relationship: "The original owner, stable hardware interfaces, later components, and component designers remain connected across product generations.",
    principles: ["relation", "form", "participation"],
    reading: "Compatibility makes a subsequent design decision consequential for people who already own the product. The interface between parts becomes a design commitment extending through time.",
    transfer: "Identify the interfaces that must remain stable so other components and contributors can change. Evaluate a new release against the installed product, as well as the new buyer.",
    limits: "The product was first announced in 2023; the dated case concerns 2024 delivery and the 2025 upgrade. A compatible module demonstrates one fulfilled commitment, without guaranteeing every future upgrade or a measured environmental benefit.",
    sources: [
      { label: "Framework: First customer shipments, February 2024", url: "https://frame.work/blog/first-framework-laptop-16-shipments-and-a-499-framework" },
      { label: "Framework: Backwards-compatible graphics, August 2025", url: "https://frame.work/blog/introducing-the-new-framework-laptop-16-with-nvidia" },
      { label: "Framework Team: Module availability, December 2025", url: "https://community.frame.work/t/in-stock-on-framework-desktop-and-updates-on-the-industry-wide-silicon-crunch/79104" },
    ],
  },
  {
    id: "fairbuds", title: "Fairbuds", year: "2024 launch; 2026 support update", group: "recent-product", credit: "Fairphone",
    summary: "Future repair actions shape even a very small object.",
    documented: "Launched on April 9, 2024, the original Fairbuds had seven replaceable parts, including batteries in the earbuds and charging case. Individual earbuds could also be replaced. Fairphone paired the hardware with a repair walkthrough using ordinary tools.",
    relationship: "Small components, expected wear, spare parts, and the owner's repair actions jointly determine the product's continued usefulness.",
    principles: ["form", "stories", "relation"],
    reading: "The anticipated relationship to maintenance becomes visible in separable parts and battery access. Hardware, instructions, and parts provision give the longevity proposition a practical structure.",
    transfer: "Start with the expected failure or wear point. Make it accessible, replaceable, and understandable, then connect that action to the support service.",
    limits: "Direct sales of the original model ended in October 2026. Fairphone states that support and spare parts will continue through at least 2030; that future promise remains a commitment whose delivery can be followed over time.",
    sources: [
      { label: "Fairphone: Fairbuds launch, April 2024 (PDF)", url: "https://www.fairphone.com/resources/pdf/Fairbuds-launch-press-release.pdf" },
      { label: "Fairphone: Repairing Fairbuds", url: "https://us.fairphone.com/stories/repairing-the-new-fairbuds" },
      { label: "Fairphone: End of sales and support commitment, November 2026", url: "https://us.support.fairphone.com/hc/en-us/articles/40374199701650-Fairbuds-End-of-sales" },
    ],
  },
  {
    id: "figma-slides", title: "Figma Slides", year: "2024", group: "recent-product", credit: "Figma",
    summary: "Feedback stays attached to the material under discussion.",
    documented: "Figma launched Slides in open beta on June 26, 2024. Polls, alignment scales, and participant face stamps capture responses within the presentation. The launch also introduced playable prototype embeds and shared presentation controls.",
    relationship: "The presenter, audience, proposal, and responses occupy a shared artifact that can be revisited after the meeting.",
    principles: ["feedback", "participation", "relation"],
    reading: "The tool gives feedback a location and context. Participants gain additional ways to respond, and a team can inspect those responses when it decides what to change.",
    transfer: "Keep a response attached to the exact proposal it concerns. Preserve enough context for an absent participant or a later decision-maker to understand it.",
    limits: "Polling provides an input mechanism. The people using it still determine how decisions are made; visible agreement does not establish equal influence or better outcomes.",
    sources: [
      { label: "Figma: Introducing Slides, June 2024", url: "https://www.figma.com/blog/introducing-figma-slides/" },
    ],
  },
  {
    id: "apple-music-playlists", title: "Apple Music collaborative playlists", year: "2024", group: "recent-product", credit: "Apple",
    summary: "Invitation, contribution, moderation, and exit shape a shared playlist.",
    documented: "Collaborative playlists arrived in iOS 17.3, released January 22, 2024. Participants can add, remove, and reorder songs and react with emoji. The host can require approval, remove collaborators, or stop collaboration; participants can leave.",
    relationship: "Listeners shape a common musical sequence through defined contribution and membership permissions.",
    principles: ["form", "participation", "feedback"],
    reading: "The playlist's form develops through interaction. Its authorship is shared within explicit boundaries, making admission, moderation, and departure part of the design.",
    transfer: "Design entry, contribution, review, and exit together. State who can change the shared object and who can change access to it.",
    limits: "An Apple Music subscription and supported access are required, and host authority remains asymmetric. Emoji reactions are social feedback; the sources do not establish that they automatically change the playlist or improve relationships.",
    sources: [
      { label: "Apple: iOS 17.3 features", url: "https://support.apple.com/en-us/118723" },
      { label: "Apple: iOS 17.3 release date", url: "https://support.apple.com/en-us/120304" },
      { label: "Apple: Playlist collaboration and permissions", url: "https://support.apple.com/en-us/118494" },
    ],
  },
  {
    id: "kulturhavna", title: "Kulturhavna", year: "2025 case study", group: "recent-brand", credit: "ANTI and Sørsida Utvikling, Ålesund",
    summary: "A resident's proposal becomes both a personal identity and planning input.",
    documented: "Residents submit three desired activities through a participation platform. Corresponding icons form a personal K-shaped mark. The platform also aggregates proposals and displays popular suggestions and realized projects. DOGA dates the identity project to 2025 and documents it in a February 2026 account.",
    relationship: "A contribution connects personal expression, a shared place identity, visible community priorities, and development decisions.",
    principles: ["participation", "form", "feedback", "reality"],
    reading: "The identity is an interface for contributing to the place. The same action produces an expression a resident can identify with and information others can use, giving participation a route beyond the graphic itself.",
    transfer: "Connect the contribution that changes a visual expression to a consequential process. Show contributors what was heard and what happened afterward.",
    limits: "The sources describe the mechanism and report realized suggestions. They do not establish that every proposal is implemented, all residents are represented, or participants control the development budget. The year identifies the documented case rather than a verified first launch date.",
    sources: [
      { label: "ANTI: A participatory identity shaped by people", url: "https://anti.as/a-participatory-identity-shaped-by-people" },
      { label: "DOGA: Kulturhavna case and project year", url: "https://doga.no/forbilder-og-eksempler/k-for-kulturhavna-en-identitet-som-vokser-med-stedet" },
      { label: "Kulturhavna: Participation platform", url: "https://www.kulturhavna.com/" },
    ],
  },
  {
    id: "spotify-cover-art", title: "Spotify Create Cover Art", year: "2024", group: "recent-brand", credit: "Spotify and commissioned contributing artists",
    summary: "Listeners compose with the brand's visual language inside the product.",
    documented: "Spotify launched its cover-art editor on October 22, 2024. Listeners could combine their own photos with Spotify Mix typography, colors, gradients, effects, and artist-made stickers. The result becomes a playlist cover that can also be shared outside the app.",
    relationship: "Brand tools, artist contributions, a listener's music collection, and personal expression meet in one authored artifact.",
    principles: ["participation", "form", "stories"],
    reading: "The visual system becomes material someone can compose with. Listeners give the shared vocabulary specific meaning through their own collections and the people they share them with.",
    transfer: "Turn part of the identity into a usable creation tool. Give people a meaningful object to make and a clear place for it in the product.",
    limits: "This is bounded authorship within Spotify's tools. Listeners do not govern the platform's identity rules. The case describes the 2024 launch; its original market and language limits should not be treated as current availability.",
    sources: [
      { label: "Spotify: Create Cover Art launch, October 2024", url: "https://newsroom.spotify.com/2024-10-22/create-cover-art-playlists-custom-beta/" },
      { label: "Spotify: Introducing Spotify Mix, May 2024", url: "https://newsroom.spotify.com/2024-05-22/introducing-spotify-mix-our-new-and-exclusive-font/" },
    ],
  },
  {
    id: "config-2025", title: "Config 2025", year: "2025", group: "recent-brand", credit: "Figma Brand Studio, with Sounds Like These and VTProDesign",
    summary: "An event identity becomes something participants can play and make with.",
    documented: "Config's 2025 identity extended across sound, motion, wayfinding, and physical spaces. A glyph synthesizer let attendees control and layer the event's sonic palette. A risograph station enabled them to print and customize posters. Figma published its account on July 3, 2025.",
    relationship: "The identity connects the event's shared language with participants' actions, sensory experience, and personal artifacts.",
    principles: ["aesthetics", "participation", "relation"],
    reading: "Coherence becomes something people experience through coordinated conditions and activities. The brand supplies a recognizable setting while participants produce particular expressions within it.",
    transfer: "Specify what people can do with an identity in the environment where they encounter it. Connect the visual vocabulary to sound, materials, movement, or making when those relationships serve the activity.",
    limits: "Participants could manipulate particular expressions and create artifacts. That does not establish collective ownership of the core identity or a measured effect on collaboration or belonging.",
    sources: [
      { label: "Figma: The visual identity for Config 2025", url: "https://www.figma.com/blog/how-we-shaped-the-visual-identity-for-config-2025/" },
    ],
  },
  {
    id: "govuk", title: "GOV.UK brand system", year: "2025 guidance; 2026 web edition", group: "recent-brand", credit: "Government Digital Service",
    summary: "Brand expression responds to the situation people are in.",
    documented: "GOV.UK published refreshed brand guidance on June 25, 2025 and moved it to an accessible web edition in March 2026. The guidance describes adapting expression to audience, content, and context: sensitive topics use a reserved treatment, while positive content can use brighter, bolder expression.",
    relationship: "A shared institutional identity adjusts to the user's circumstances and the content of a particular service or communication.",
    principles: ["attunement", "aesthetics", "relation"],
    reading: "The identity's coherence includes sensitivity to context. Recognizable rules can accommodate differences in emotional and practical circumstances, giving teams an operational way to make those adjustments.",
    transfer: "Write identity rules around situations people face. Include examples of when expression should become quieter, more direct, or more supportive.",
    limits: "The adaptations follow centrally authored guidance. Publication and implementation establish a mechanism, without proving a quantified increase in trust or task completion caused by the refresh.",
    sources: [
      { label: "GOV.UK: Brand guidelines and publication history", url: "https://www.gov.uk/government/publications/govuk-brand-guidelines" },
      { label: "GOV.UK: Context-sensitive brand guidance", url: "https://brand.design-system.service.gov.uk/introduction/" },
    ],
  },
  {
    id: "framework", title: "Framework Laptop", group: "product", credit: "Framework",
    summary: "Repair and upgrade extend the owner's role.",
    documented: "Framework publishes replacement and upgrade guides for Laptop 13 components, including batteries, displays, keyboards, mainboards, memory, and storage. Its Marketplace connects owners with parts, modules, tools, and model compatibility information.",
    relationship: "The owner depends on physical access, repair knowledge, compatible components, and a supplier that continues to provide them.",
    principles: ["relation", "participation", "stories"],
    reading: "Ownership becomes an ongoing capacity to intervene. The product's usefulness emerges from the coordination of hardware, instructions, and parts access. Repairable construction gives a visible form to a belief about the owner's agency.",
    transfer: "Include parts, tools, documentation, and compatibility in the product brief. Design the maintenance experience alongside first use.",
    limits: "The sources establish repair and upgrade provisions. They do not guarantee indefinite availability or demonstrate that customer repairs feed subsequent product decisions.",
    sources: [
      { label: "Framework: Laptop 13 guides", url: "https://guides.frame.work/c/Framework_Laptop" },
      { label: "Framework: Marketplace", url: "https://frame.work/marketplace" },
    ],
  },
  {
    id: "fairphone", title: "Fairphone", group: "product", credit: "Fairphone",
    summary: "Maintenance becomes a constraint on physical form.",
    documented: "Fairphone connects diagnosis with model-specific repair instructions, spare parts, and service-centre repair. Its repair guides describe accessible component replacements, including batteries and displays.",
    relationship: "The phone's construction and support system shape what its owner can repair and when professional service is needed.",
    principles: ["form", "stories", "reality"],
    reading: "A relationship to future maintenance affects assembly and component access. Repair instructions make material dependencies legible, while the ability to act on them gives the brand's longevity proposition practical meaning.",
    transfer: "Specify the owner's maintenance actions as design requirements. Make the pathway from diagnosis to repair understandable.",
    limits: "Repairability is model-specific. Replaceable parts do not imply that every component is available separately or interchangeable between generations.",
    sources: [
      { label: "Fairphone: Repairs", url: "https://www.fairphone.com/repairs" },
      { label: "Fairphone: Component replacement and compatibility", url: "https://us.support.fairphone.com/hc/en-us/articles/37412501738514-How-to-replace-spare-parts-on-The-Fairphone-Gen-6-Gen-6" },
    ],
  },
  {
    id: "patagonia", title: "Patagonia Worn Wear", group: "product", credit: "Patagonia",
    summary: "Care, repair, and transfer continue the product experience.",
    documented: "Worn Wear connects used-product sales and trade-in credit with repair and care. Patagonia describes inspecting, authenticating, and grading used items, repairing them when needed. Its care site also provides DIY guides and repair videos.",
    relationship: "A garment passes between wearer, care knowledge, repair service, and a subsequent owner.",
    principles: ["relation", "participation"],
    reading: "Continued usefulness depends on a connected service and knowledge system. Teaching repair gives wearers an active role in sustaining that usefulness, while resale creates a designed handoff between owners.",
    transfer: "Give care and transfer usable pathways within the product experience. Make instructions and service access easy to find after purchase.",
    limits: "These sources document care and circulation. They do not establish a loop from repair observations to product redesign or a quantified environmental outcome.",
    sources: [
      { label: "Patagonia: Worn Wear", url: "https://www.patagonia.com/worn-wear/" },
      { label: "Patagonia: Product care and repair", url: "https://www.patagonia.com/repairs/" },
    ],
  },
  {
    id: "ikea", title: "IKEA Buyback & Resell", group: "product", credit: "IKEA, United States service",
    summary: "Assessment and handoff make a second ownership possible.",
    documented: "The US service begins with an online estimate for eligible products. Owners bring assembled items to a participating store for assessment. Accepted items receive an IKEA refund card and enter the store's resale offering.",
    relationship: "The first owner, condition assessment, store credit, and resale channel form a sequence that enables transfer.",
    principles: ["relation", "reality"],
    reading: "The product's onward life depends on coordinated actions by the owner and retailer. Eligibility rules and assessment make an abstract idea of recirculation tangible enough for someone to act on.",
    transfer: "Design the exit and transfer process as carefully as purchase: eligibility, preparation, assessment, and handoff each need a clear next action.",
    limits: "Participation depends on product eligibility, physical inspection, and location. This US service description does not establish measured environmental benefits or terms in other markets.",
    sources: [
      { label: "IKEA: How the US service works", url: "https://www.ikea.com/us/en/customer-service/knowledge/articles/ff5aae61-0984-4167-a0a0-0e033b8eea6a.html" },
    ],
  },
  {
    id: "lego", title: "LEGO Ideas", group: "product", credit: "The LEGO Group and participating fan creators",
    summary: "Community support has a defined route into product review.",
    documented: "LEGO Ideas accepts fan product proposals. Reaching 10,000 supporters qualifies an eligible idea for LEGO review. The company may request additional model information and subsequently select a proposal for production.",
    relationship: "Fan authorship, community support, professional review, and possible manufacture are connected through explicit stages.",
    principles: ["participation", "feedback", "stories"],
    reading: "Contributors participate upstream of product selection. Support becomes consequential because the process specifies what it can trigger, while the review stage locates final selection authority.",
    transfer: "Give participation a clear route into decisions. State what a contribution can change, where review occurs, and how contributors receive attribution or reward.",
    limits: "The support threshold secures review. Production remains a company decision; community support does not create shared control of the product portfolio.",
    sources: [
      { label: "LEGO: About LEGO Ideas", url: "https://www.lego.com/en-us/themes/ideas/about" },
      { label: "LEGO: After 10,000 supporters", url: "https://www.lego.com/en-ca/service/help-topics/article/what-happens-to-my-product-idea-after-i-reach-10-000-supporters" },
    ],
  },
  {
    id: "figma", title: "Figma multiplayer and Community", group: "product", credit: "Figma and Community contributors",
    summary: "Presence, permissions, and reuse organize shared work.",
    documented: "Figma supports simultaneous work in a shared file, with permissions determining participant access. Community creators can publish resources that other people duplicate and adapt in their own files.",
    relationship: "The evolving artifact sits among collaborators, reviewers, resource creators, and adapting users.",
    principles: ["form", "relation", "feedback"],
    reading: "The experience is shaped by who can enter, contribute, review, and reuse. Collaborative critique can change the artifact during production; the particular team practice determines whether feedback leads to learning.",
    transfer: "Design participant roles and the movement of work between people as core product behavior. Make contribution, access, and attribution understandable.",
    limits: "Duplicated Community files are independent. They do not inherit the original's comments, version history, permissions, or subsequent updates. Reuse alone does not establish continuing reciprocal collaboration.",
    sources: [
      { label: "Figma: Multiplayer and permissions", url: "https://help.figma.com/hc/en-us/articles/1500006775761-How-many-people-can-be-in-a-file-at-once" },
      { label: "Figma: Duplicate Community files", url: "https://help.figma.com/hc/en-us/articles/360038510873-Duplicate-Community-files" },
    ],
  },
  {
    id: "mozilla", title: "Mozilla Open Design", year: "2016–2017", group: "brand", credit: "Mozilla and johnson banks",
    summary: "Public response enters a guided identity process.",
    documented: "Mozilla and johnson banks published work through phases of ideation, concept development, refinement, and guidance. People could respond to work in progress. The 2017 identity also allowed communities to vary imagery and color within shared rules.",
    relationship: "The design team, organization, public respondents, and local communities participate at different stages and with different authority.",
    principles: ["participation", "attunement", "stories"],
    reading: "The development process expresses the organization's commitment to openness. Published work makes response possible before the identity is complete; shared rules subsequently make local expression possible.",
    transfer: "Publish useful intermediate artifacts and explain how contributions affect decisions. Define what remains open at each stage.",
    limits: "Mozilla explicitly excluded crowdsourced selection and voting. This was guided consultation with bounded contribution. It is a historical identity, distinct from Mozilla's later work.",
    sources: [
      { label: "Mozilla: About Open Design", url: "https://blog.mozilla.org/opendesign/about/" },
      { label: "Mozilla: Arrival, January 2017", url: "https://blog.mozilla.org/opendesign/arrival/" },
    ],
  },
  {
    id: "mit-pentagram", title: "MIT Media Lab: group identities", year: "2014", group: "brand", credit: "Michael Bierut and Aron Fay, Pentagram",
    summary: "A shared grammar relates research groups to their institution.",
    documented: "Pentagram used a seven-by-seven grid to construct an ML monogram and related marks for 23 research groups. The grid carried forward a structure from the preceding anniversary identity. The brief sought both lasting recognition and flexibility.",
    relationship: "Each research group remains distinct while its mark visibly belongs to a common institution and family of groups.",
    principles: ["relation", "aesthetics", "stories"],
    reading: "Coherence comes from shared construction rules. Difference becomes legible within the system, giving the organization a way to express both its parts and their relationship to the whole.",
    transfer: "Design the grammar of extension alongside the master mark. Specify how new entities enter and how their identities relate.",
    limits: "This is evidence of an authored visual system. It does not establish that research groups governed the rules or that the identity changed organizational behavior.",
    sources: [
      { label: "Pentagram: MIT Media Lab", url: "https://www.pentagram.com/news/mit-media-lab" },
    ],
  },
  {
    id: "mit-generative", title: "MIT Media Lab: individual identities", year: "2010", group: "brand", credit: "E Roon Kang and Richard The with TheGreenEyl; programming and design by Willy Sengewald",
    summary: "Members choose individual marks within a common system.",
    documented: "The anniversary identity could generate more than 40,000 logo variations. A custom interface let faculty, staff, and students choose and claim marks for business cards and webpages; supporting software enabled individualized animations. Kang dates its unveiling to 2010.",
    relationship: "Individual selection and a shared generation system connect personal expression to collective belonging.",
    principles: ["form", "relation", "participation"],
    reading: "Members can locate themselves within an identity through a meaningful choice. The common constraints preserve recognition across individual expressions.",
    transfer: "Create a bounded way for members to express difference. Give them a usable tool and an actual occasion to apply the result.",
    limits: "Choosing a generated mark is bounded personalization. The sources do not establish participant control over the algorithm. Pentagram's subsequent identity replaced this system.",
    sources: [
      { label: "E Roon Kang: MIT Media Lab Identity", url: "https://eroonkang.com/feature/mit-media-lab-identity" },
      { label: "Richard The: MIT Media Lab Identity", url: "https://richardthe.com/medialab" },
    ],
  },
  {
    id: "ocad", title: "OCAD University", year: "2011", group: "brand", credit: "Bruce Mau Design and selected OCAD University student contributors",
    summary: "Student work enters the institution's visual identity.",
    documented: "Bruce Mau Design developed black-and-white window forms influenced by the university's building and student work. The framework invited selected graduating students to contribute artwork, allowing successive cohorts to enter the institution's expression.",
    relationship: "A stable institutional frame holds changing contributions from the people who study there.",
    principles: ["participation", "aesthetics", "stories"],
    reading: "The designer establishes conditions for others' work to appear. Successive contributions can create a visual record of the community while the frame sustains recognition.",
    transfer: "Specify the contribution ritual, selection process, credit, and archive alongside the visual container.",
    limits: "Participation is curated. The university's 2011 account identifies departmental medal winners. These sources do not demonstrate uninterrupted annual operation through 2026.",
    sources: [
      { label: "Bruce Mau Design: OCADU", url: "https://www.brucemaudesign.com/work/ocadu" },
      { label: "OCAD University: Sketch, 135th anniversary edition", url: "https://openresearch.ocadu.ca/id/eprint/1295/1/Sketch%20135th%20Anniversary%20Edition%202011.pdf" },
    ],
  },
  {
    id: "nordkyn", title: "Visit Nordkyn", group: "brand", credit: "Neue Design Studio",
    summary: "Weather conditions influence the identity's form.",
    documented: "Local businesses in Lebesby and Gamvik sought a common identity for tourism. Neue's system used meteorological data, including wind and temperature, to change the logo. The studio documents applications across digital communication and physical signage.",
    relationship: "Place, weather data, transformation rules, and visual expression remain connected.",
    principles: ["form", "aesthetics", "reality"],
    reading: "Environmental conditions become consequential design inputs. The identity offers a perceptible relationship to the place it represents, while the rules preserve coherence across changing outputs.",
    transfer: "Choose a real condition that matters to the organization. Define how it changes the output, including usable fallback states when data is unavailable.",
    limits: "This historical case establishes weather-responsive graphics. The continued operation of its generator was not verified, and data response alone does not establish participation or organizational learning.",
    sources: [
      { label: "Neue: Visit Nordkyn", url: "https://neue.no/work/visit-nordkyn/" },
    ],
  },
  {
    id: "melbourne", title: "City of Melbourne", group: "brand", credit: "Landor; primary account by team member Jefton Sungkar",
    summary: "A civic portfolio gains a shared visual structure.",
    documented: "Landor developed an identity after the city had accumulated separate logos for services and initiatives. Sungkar describes an audit involving public opinion and stakeholder interviews. The M became a shared structure for different aspects of the city's activity.",
    relationship: "Individual services, the municipality, and public recognition are joined through one identity architecture.",
    principles: ["relation", "aesthetics"],
    reading: "Visual coherence can help make a complex institution understandable while preserving differences among its activities. The relational move is the explicit organization of parts within a common system.",
    transfer: "Design extension rules and hierarchy for everyday teams. Examine whether the identity helps people understand which services belong together.",
    limits: "The designer's account describes process and intent. It provides no measured evidence of reduced management costs, improved public understanding, or shared civic governance.",
    sources: [
      { label: "Jefton Sungkar: City of Melbourne project account", url: "https://www.jefton.com/work" },
    ],
  },
  {
    id: "casa", title: "Casa da Música", year: "2007", group: "brand", credit: "Stefan Sagmeister, Matthias Ernstberger, Ralph Ammer, and Quentin Walesch",
    summary: "Architecture supplies a repeatable source for identity.",
    documented: "Sagmeister's identity derives a family of forms from the concert hall's architecture in Porto. Different views create related expressions across applications. The studio's project video credits Ralph Ammer with a logo generator.",
    relationship: "The building, institutional program, and public expression share a visual source.",
    principles: ["form", "aesthetics", "stories"],
    reading: "A specific place supplies constraints for variation. The identity can express different aspects of the institution while sustaining a recognizable relationship to its home.",
    transfer: "Find a meaningful source in the organization's actual life, then turn that relationship into repeatable design rules and a usable production tool.",
    limits: "The accessible primary account supports architectural derivation and a generator. It does not fully specify the color algorithm or establish an automatic response to live sound.",
    sources: [
      { label: "Stefan Sagmeister: Casa da Música", url: "https://sagmeister.com/work/casa-da-musica/" },
      { label: "Stefan Sagmeister: Project film and generator credits", url: "https://vimeo.com/17353965" },
    ],
  },
  {
    id: "tate", title: "Tate", year: "2000; refined 2016", group: "brand", credit: "Original identity by Wolff Olins; refinement by North",
    summary: "An identity is adjusted in response to use.",
    documented: "Wolff Olins developed a variable identity for Tate's galleries. North later redrew the mark and consolidated variations into a single recognizable symbol suited to digital applications. North describes the work as addressing practical issues in the existing identity.",
    relationship: "Recognition, media conditions, and everyday implementation influence how the identity is maintained.",
    principles: ["relation", "attunement", "feedback"],
    reading: "Attunement can involve reducing variation when use exposes friction. The relevant feedback is the documented connection between practical problems and a change to the design system.",
    transfer: "Record where an identity becomes difficult to use. Adjust those parts while protecting the relationships that sustain recognition.",
    limits: "This is the designers' stated rationale. The primary account does not establish a specific moiré problem or independently measured performance gains.",
    sources: [
      { label: "North: Tate", url: "https://northdesign.com/project/tate/" },
      { label: "Tate: Attribution of the 2016 identity", url: "https://shop.tate.org.uk/tate-logo-white-mug/21407.html" },
      { label: "Adam Throup: Firsthand account of the original identity", url: "https://www.theartnewspaper.com/2000/05/01/adam-throup-on-the-branding-of-the-tate" },
    ],
  },
];

export const PATTERNS = [
  { title: "A stable anchor with room to vary", body: "Define what sustains recognition, trust, or compatibility, and what can change through context or contribution.", question: "What must remain stable so that meaningful change becomes possible?" },
  { title: "Participation with a route into decisions", body: "Connect contributions to explicit stages, decision rights, attribution, and feedback to contributors.", question: "What can a participant change, and how will they know their contribution mattered?" },
  { title: "Feedback as a production input", body: "Give observations a route into changes to the product, identity, or rules that govern them.", question: "Which signal can change the system, who acts on it, and what follows?" },
  { title: "Design beyond the first use", body: "Include maintenance, repair, transfer, reinterpretation, and retirement in the brief.", question: "What happens after the first owner, campaign, team, or intended use?" },
  { title: "Context as an input", body: "Translate a relevant condition into an understandable design response. Keep the connection visible enough to examine.", question: "What real condition changes the output, and why does that relationship matter?" },
];

export function caseStudiesMarkdown() {
  const lines = [
    "# Relational Design Case Studies", "",
    "Product and identity systems examined through the principles of Relational Design by Alfred Daniel Dickson II, Action Systems Universal.", "",
    "These are readings of work by the credited designers and organizations. Documented design mechanisms are separated from relational interpretation and the limits of the available evidence.", "",
    `Sources checked ${SOURCE_DATE}. Recent entries identify documented releases and design changes from 2024–2026.`, "",
    "## Principles", "",
    ...PRINCIPLES.flatMap(p => [`### ${p.title}`, "", p.description, ""]),
  ];
  for (const group of CASE_GROUPS) {
    const cases = CASE_STUDIES.filter(c => c.group === group.id);
    if (!cases.length) continue;
    lines.push(`## ${group.title}`, "");
    for (const item of cases) {
      lines.push(`### ${item.title}${item.year ? ` (${item.year})` : ""}`, "", item.credit, "",
        "#### Documented design", "", item.documented, "",
        "#### Designed relationship", "", item.relationship, "",
        "#### Relational reading", "", item.reading, "",
        `Principles: ${item.principles.map(id => PRINCIPLES.find(p => p.id === id).title).join("; ")}.`, "",
        "#### Apply it", "", item.transfer, "",
        "#### Limits of the evidence", "", item.limits, "",
        "#### Sources", "", ...item.sources.map(s => `- [${s.label}](${s.url})`), "");
    }
  }
  lines.push("## Patterns to apply", "");
  for (const pattern of PATTERNS) lines.push(`### ${pattern.title}`, "", pattern.body, "", pattern.question, "");
  return `${lines.join("\n").trim()}\n`;
}
