def get_clean_craft_dom():
    items = [
        ("/mockups-projects/mediscan-cover.png", "MediScan medicine analyzer dashboard and pharmaceutical insights"),
        ("/mockups-projects/outreach-cover.png", "Outreach OS email outreach campaign pipeline and Gemini AI automation dashboard"),
        ("/mockups-projects/quelvyn-cover.png", "Quelvyn AI multi-agent orchestration architecture and execution graph"),
        ("/mockups-projects/cloudfile-cover.png", "CloudFile Manager cloud asset explorer and file upload dashboard"),
        ("/mockups-projects/mediscan-cover.png", "MediScan responsive clinical details and medicine safety breakdown"),
        ("/mockups-projects/outreach-cover.png", "Outreach OS campaign dispatch manager and Gmail integration view"),
        ("/mockups-projects/quelvyn-cover.png", "Quelvyn AI agent workflow routing and state persistence interface"),
        ("/mockups-projects/cloudfile-cover.png", "CloudFile Manager secure cloud file storage and metadata inspector"),
        ("/mockups-projects/mediscan-cover.png", "MediScan modern accessible pharmaceutical intelligence application")
    ]

    li_elements = []
    for i, (src, alt) in enumerate(items):
        encoded_src = src.replace('/', '%2F')
        srcset = f"/_next/image?url={encoded_src}&amp;w=256&amp;q=75 256w, /_next/image?url={encoded_src}&amp;w=384&amp;q=75 384w, /_next/image?url={encoded_src}&amp;w=640&amp;q=75 640w, /_next/image?url={encoded_src}&amp;w=750&amp;q=75 750w, /_next/image?url={encoded_src}&amp;w=828&amp;q=75 828w, /_next/image?url={encoded_src}&amp;w=1080&amp;q=75 1080w, /_next/image?url={encoded_src}&amp;w=1200&amp;q=75 1200w, /_next/image?url={encoded_src}&amp;w=1920&amp;q=75 1920w, /_next/image?url={encoded_src}&amp;w=2048&amp;q=75 2048w, /_next/image?url={encoded_src}&amp;w=3840&amp;q=75 3840w"
        img = f'<img alt="{alt}" loading="lazy" decoding="async" data-nimg="fill" class="object-cover" style="position:absolute;height:100%;width:100%;left:0;top:0;right:0;bottom:0;color:transparent" sizes="(min-width: 900px) 34vw, 64vw" srcSet="{srcset}" src="/_next/image?url={encoded_src}&amp;w=3840&amp;q=75"/>'
        li = f'<li style="--i:{i}">{img}</li>'
        li_elements.append(li)

    lis_html = "".join(li_elements)

    craft_html = f'''<section id="craft" data-tone="paper" style="--n:9" class="craft tone-paper relative"><div class="craft-stage sticky top-0 h-svh overflow-hidden"><div class="craft-clean wrap"><div class="craft-hero"><p style="--j:0" class="craft-in text-meta text-muted">(<!-- -->Craft<!-- -->)</p><h2 class="craft-title"><span class="craft-line"><span style="--j:0">I use AI, but</span></span><span class="craft-line"><span style="--j:1">I don&#x27;t ship <em class="accent-serif text-ember">slop.</em></span></span></h2><p style="--j:2" class="craft-in craft-lede text-muted">The models make me faster. The decisions stay mine: every layout and every line is read, questioned and rewritten until it earns its place.</p></div><ul data-loop="" aria-label="Project mockups" class="craft-reel">{lis_html}</ul></div><div class="craft-shimmer pointer-events-none absolute inset-0 -z-10" aria-hidden="true"></div><div class="craft-burn pointer-events-none absolute inset-0 -z-10" aria-hidden="true"><span class="craft-burn-radial absolute inset-0 block"></span><span class="craft-burn-beam pointer-events-none absolute block"></span></div></div></section>'''
    return craft_html

print("Craft DOM generator ready.")
