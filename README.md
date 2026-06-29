# Buffertron (UJPO) Example

Example to demonstrate usage of [node-buffertron-ujpo](https://github.com/redneck-f25/node-buffertron-ujpo).

## Usage

```sh
git clone https://github.com/redneck-f25/node-buffertron-ujpo-example buffertron-ujpo-example
cd buffertron-ujpo-example
npm install
node main.js
```

```sh
printf '{"request-id": 42, "device-id": "'"$HOSTNAME"'","timestamp": "%(%FT%T%z(%Z))T", "DATA": ["one","two"]}' -1 | socat -t 0 - udp:127.0.0.1:3495
printf 'foobar' | socat -t 0 - udp:127.0.0.1:3495
```

**Output:**

```text
2026-06-29T05:58:02.406Z [20528] Buffertron Receiver listening at 127.0.0.1:3458
2026-06-29T05:58:02.408Z [20528] Buffertron Gateway listening at 127.0.0.1:3458/udp
2026-06-29T05:59:27.551Z [20528] RX 165 bytes with 1 dataset (73.0 % of 226 bytes, brotli)
2026-06-29T05:59:27.551Z [20528] {
  "messageCounter": 17,
  "txTimestamp": 1782712767.548,
  "datasets": [
    {
      "rxTimestamps": [
        1782712766.886
      ],
      "type": "json",
      "data": {
        "request-id": 42,
        "device-id": "denkmatte",
        "timestamp": "2026-06-29T07:59:26+0200(CEST)",
        "DATA": [
          "one",
          "two"
        ]
      }
    }
  ]
}
2026-06-29T05:59:27.551Z [20528] {"request-id":42,"device-id":"denkmatte","timestamp":"2026-06-29T07:59:26+0200(CEST)","DATA":["one","two"]}
2026-06-29T06:00:12.615Z [20528] RX 111 bytes with 1 dataset (77.6 % of 143 bytes, brotli)
2026-06-29T06:00:12.616Z [20528] {
  "messageCounter": 26,
  "txTimestamp": 1782712812.613,
  "datasets": [
    {
      "rxTimestamps": [
        1782712809.653
      ],
      "type": "bytes",
      "data": [
        102,
        111,
        111,
        98,
        97,
        114
      ]
    }
  ]
}
2026-06-29T06:00:12.617Z [20528] [102,111,111,98,97,114]
```
