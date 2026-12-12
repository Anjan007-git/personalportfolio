from parse_flight import simulate_rsc_parser

with open('cloned_site/about.rsc', 'rb') as f:
    stream_bytes = f.read()

ok, rows = simulate_rsc_parser(stream_bytes)
print(f"simulate_rsc_parser ok={ok}, rows={len(rows)}")
