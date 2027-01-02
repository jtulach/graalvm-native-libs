window.BENCHMARK_DATA = {
  "lastUpdate": 1798883485507,
  "repoUrl": "https://github.com/jtulach/graalvm-native-libs",
  "entries": {
    "persist JMH": [
      {
        "commit": {
          "author": {
            "email": "jaroslav.tulach@apidesign.org",
            "name": "Jaroslav Tulach",
            "username": "jtulach"
          },
          "committer": {
            "email": "jaroslav.tulach@apidesign.org",
            "name": "Jaroslav Tulach",
            "username": "jtulach"
          },
          "distinct": true,
          "id": "089eda9af48578edf9b1f8452ec0ea3ea547bc90",
          "message": "TEMPORARY: run full benchmarks on push to seed gh-pages (drop before merge)\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-25T18:16:50+02:00",
          "tree_id": "edd1bacbf5780bcdc8afd85ec1a6179833a9c2df",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/089eda9af48578edf9b1f8452ec0ea3ea547bc90"
        },
        "date": 1790355528999,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 504200.44291674084,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3801105.701594591,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 16879393.428529855,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 30296111.334792495,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6898780.317000411,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10733732.15877171,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1790408475199,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 508943.0209007456,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3836605.641710684,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 17404057.974047396,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 30360014.265375655,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6978472.539215437,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10735068.220113218,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1790498964941,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 512867.4230028889,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3919985.691277685,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 17750545.94295777,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 30684816.35651462,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6975261.232170522,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10742916.849585637,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1790586612362,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 731196.4604788568,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 2173457.8777792477,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 26243191.79102565,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 40373954.4464273,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6476061.240160663,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10533558.007310336,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1790673685950,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 504037.9593602964,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3952599.8722334015,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 17738603.56010937,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 30840175.817819566,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6835657.51550712,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10721719.37648748,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1790759760031,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 502266.6424659158,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3573435.560131298,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 16863133.634307373,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 29462022.284340624,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6849462.73108537,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10753984.205123086,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1790847729692,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 494504.37999177846,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3938896.783439934,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 17572596.402430512,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 30321517.15612705,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6989631.195761596,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10732577.636991622,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1790932592443,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 509560.58294598525,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3936778.58254082,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 17588007.164180744,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 29017830.60479487,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6834963.822038728,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10662432.90078623,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791017160612,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 832271.5709750396,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3707934.624795407,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 31813449.260143932,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 53997445.79080745,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 9877893.8567031,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 18910073.15050718,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791104496493,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 824923.3263766657,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 2987094.550799912,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 31120288.107036803,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 51986267.9002454,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 9690682.468554916,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 18187350.83668661,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791193797251,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 812195.03705484,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3480026.314140283,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 31707719.694482584,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 54878928.603590526,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 9907079.000839306,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 18086848.386382725,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791279666424,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 506523.15521825175,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3899283.7141020917,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 16042514.961890839,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 28920536.838390246,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6752896.449159063,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10385131.21945986,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791365887751,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 514177.94566456834,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3911587.3038646164,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 17768853.364312213,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 30728059.88060159,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6951449.988872443,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10892715.154939704,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791452733765,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 658520.1737333153,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4322728.471011307,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 22113574.174682345,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 36936182.54194769,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6855316.622441853,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12946863.114596104,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791539672104,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 512710.5087878517,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3791235.9166958113,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 17768215.02961206,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 30395252.54782254,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6961411.593678775,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10831261.705706222,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791624056171,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 505736.0719479237,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3940859.9836886567,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 17425254.881784625,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 30440063.610012304,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6979548.446781293,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10830201.14586232,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791711139292,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 665474.1678147671,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4222632.152260324,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 21368124.766768906,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 36877935.54538211,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 7161382.616448325,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 13060317.508153034,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791799477827,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 484990.0000329554,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 1724596.6823879788,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 16079401.153441982,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 25055421.342302125,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 5174706.903685097,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 7904645.770317722,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791885371829,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 784249.5433134111,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3145837.8001531884,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 30379270.806718647,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 51498018.05545515,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 10070251.153953264,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 17634220.354464218,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a889f0ee61168af1fc94e0b6047d2490130e9f41",
          "message": "Updating to GraalVM 25.4.4.1.1 (#10)",
          "timestamp": "2026-10-28T20:12:37Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/a889f0ee61168af1fc94e0b6047d2490130e9f41"
        },
        "date": 1793222316848,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 484836.1334068477,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3182953.2251466275,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 17890572.00207874,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 29490632.98521839,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 7356533.2639335925,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10131398.237135151,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "789a7f43c6193ede818992615ca46f376df41273",
          "message": "Speeding up by avoiding toByteArray() copy",
          "timestamp": "2026-10-29T06:22:01Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/789a7f43c6193ede818992615ca46f376df41273"
        },
        "date": 1793255751600,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 788103.9976190781,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3488602.3686329243,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 33012182.74614917,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 51468062.12858798,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 12104052.793269373,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 19997672.65349745,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "d6c145a78790c3b095b00b8b6ad27ff46138d537",
          "message": "Adding Kryo I/O benchmark as a baseline",
          "timestamp": "2026-10-29T07:06:43Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/d6c145a78790c3b095b00b8b6ad27ff46138d537"
        },
        "date": 1793258358338,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19167227.565813843,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18027653.21384875,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 490263.07188112196,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3368178.6012814757,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 17582653.051991124,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 27503526.326227944,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8370695.428502127,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12237209.144438615,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "d6c145a78790c3b095b00b8b6ad27ff46138d537",
          "message": "Adding Kryo I/O benchmark as a baseline",
          "timestamp": "2026-10-29T07:06:43Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/d6c145a78790c3b095b00b8b6ad27ff46138d537"
        },
        "date": 1793264942535,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 31890242.734661996,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 32843821.473047167,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 787921.9630217198,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3850621.1491342043,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 31595264.315132428,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 51064456.43950889,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 12042261.313952995,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 21436128.814325783,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "5db49d793dfb88e904ba59ba834e7f656b1774ac",
          "message": "Speed up bench/channel by reusing allocated memory segments",
          "timestamp": "2026-10-30T06:05:35Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/5db49d793dfb88e904ba59ba834e7f656b1774ac"
        },
        "date": 1793341658063,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19750587.17786634,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 17149839.840397563,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 508245.46995552006,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3396486.195582483,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18157980.389650892,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 30269469.214110345,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8512316.266667439,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12285554.246653555,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "4ba69bed7065129709dbbbd381e78e0c9e33e0ea",
          "message": "Avoid realloc when the size matches",
          "timestamp": "2026-10-30T06:33:46Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/4ba69bed7065129709dbbbd381e78e0c9e33e0ea"
        },
        "date": 1793343857757,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 27779747.961938847,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 30510713.753460657,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 740853.6416472133,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 2092457.431219584,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 22684299.071805764,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 37609811.66586683,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 7526901.580256022,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 9344265.516702598,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "4ba69bed7065129709dbbbd381e78e0c9e33e0ea",
          "message": "Avoid realloc when the size matches",
          "timestamp": "2026-10-30T06:33:46Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/4ba69bed7065129709dbbbd381e78e0c9e33e0ea"
        },
        "date": 1793344963333,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 20194014.65518209,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 19332278.636978026,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 463160.28755032696,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 2136849.433555389,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 16056465.243788525,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 23555193.516708355,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6513059.512314502,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10239251.88814495,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "d6c145a78790c3b095b00b8b6ad27ff46138d537",
          "message": "Adding Kryo I/O benchmark as a baseline",
          "timestamp": "2026-10-29T07:06:43Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/d6c145a78790c3b095b00b8b6ad27ff46138d537"
        },
        "date": 1793352119843,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19327673.987887222,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18333002.776793342,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 484143.52582062205,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3239153.11896318,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18177508.364951413,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 29228784.502816964,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 7899777.60850893,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 11742723.591482932,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "efa58e7272d538c0541a405573395f3f4de6b64e",
          "message": "Increase the default number of iterations otherwise JVM initialization dominates the wall clock time",
          "timestamp": "2026-10-30T15:58:24Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/efa58e7272d538c0541a405573395f3f4de6b64e"
        },
        "date": 1793376454505,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 32920659.658841714,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 32341928.820370734,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 780852.1565923957,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3219300.045565982,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 30824814.949229468,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 50680861.88945941,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 11828656.158878028,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 21438662.87701996,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "673695ac5d3832fdcb7eed1078ce8152fa6d846c",
          "message": "Measure mean, not median",
          "timestamp": "2026-10-30T21:05:27Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/673695ac5d3832fdcb7eed1078ce8152fa6d846c"
        },
        "date": 1793395126089,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 18916366.66828403,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 17963035.223789103,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 501753.16118191375,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3479883.0007239613,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18068375.706728905,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 28320388.67833601,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8385678.346907764,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12104740.336938754,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3906f98081516e502a54635ca1101e126c52804f",
          "message": "Speed up bench/channel by reusing allocated memory segments (#11)",
          "timestamp": "2026-10-31T04:08:00Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/3906f98081516e502a54635ca1101e126c52804f"
        },
        "date": 1793423454431,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 37006269.23851006,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 34590749.85286156,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 806188.7612105412,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3634029.2927955687,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 31639056.971759763,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 50651910.64529433,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 12157503.436349178,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 20779671.53152332,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3906f98081516e502a54635ca1101e126c52804f",
          "message": "Speed up bench/channel by reusing allocated memory segments (#11)",
          "timestamp": "2026-10-31T04:08:00Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/3906f98081516e502a54635ca1101e126c52804f"
        },
        "date": 1793437883315,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19316853.86301234,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 14622662.310464231,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 489410.01814536174,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3475313.174424116,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18397197.124909427,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 30244502.348259922,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8476180.13667865,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12445095.666824656,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3906f98081516e502a54635ca1101e126c52804f",
          "message": "Speed up bench/channel by reusing allocated memory segments (#11)",
          "timestamp": "2026-10-31T04:08:00Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/3906f98081516e502a54635ca1101e126c52804f"
        },
        "date": 1793527187712,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 20463894.275989335,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 22661918.485792886,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 613543.8994613759,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3738904.1524087614,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 22580549.92313465,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 38040067.89883956,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8707799.617425589,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 16015912.807668863,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3906f98081516e502a54635ca1101e126c52804f",
          "message": "Speed up bench/channel by reusing allocated memory segments (#11)",
          "timestamp": "2026-10-31T04:08:00Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/3906f98081516e502a54635ca1101e126c52804f"
        },
        "date": 1793614950030,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 17543151.881243538,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18307444.26444265,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 488082.6188086186,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3464121.0479730126,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18690465.130850792,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 29572731.966093134,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 7950572.226474042,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12621630.711580932,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3906f98081516e502a54635ca1101e126c52804f",
          "message": "Speed up bench/channel by reusing allocated memory segments (#11)",
          "timestamp": "2026-10-31T04:08:00Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/3906f98081516e502a54635ca1101e126c52804f"
        },
        "date": 1793701451684,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19852452.41426845,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 17621633.975812938,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 488529.8537078865,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3275244.4820494796,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18155340.17867041,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 29018170.283339426,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8374858.464475677,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 11827726.933311991,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3906f98081516e502a54635ca1101e126c52804f",
          "message": "Speed up bench/channel by reusing allocated memory segments (#11)",
          "timestamp": "2026-10-31T04:08:00Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/3906f98081516e502a54635ca1101e126c52804f"
        },
        "date": 1793787141147,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 22658462.999272823,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 21993442.97386415,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 605088.634846818,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4614643.129981278,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 23094784.701647606,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 38039413.03723859,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8781662.596459717,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 15837422.779641574,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1793877629388,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 22014242.158025425,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 22638843.3570752,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 604178.8919746425,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3963384.6845295704,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 23014292.153046142,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 38143346.505635716,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8393123.899959626,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 15670461.42357485,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "379abeb43413a3cc48c211e772a0e0ed9d392f9a",
          "message": "Vue.js app to display the graphs",
          "timestamp": "2026-11-05T17:26:28Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/379abeb43413a3cc48c211e772a0e0ed9d392f9a"
        },
        "date": 1793900389918,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 22572325.27159832,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 22711956.692277137,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 602589.2395891687,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4285518.482701247,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 22664754.823918354,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 37808666.42621491,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8612527.871071322,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 16054024.370132051,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "379abeb43413a3cc48c211e772a0e0ed9d392f9a",
          "message": "Vue.js app to display the graphs",
          "timestamp": "2026-11-05T17:26:28Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/379abeb43413a3cc48c211e772a0e0ed9d392f9a"
        },
        "date": 1793901789512,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 18744271.003269795,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18359003.79789434,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 487306.5020673619,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3201939.9232431636,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18510467.76288083,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 29687274.22506502,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8355353.389063713,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12094265.605752306,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1793959904383,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 18752055.027299214,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18163635.998907153,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 494722.95743112965,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3320327.4199220366,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 17543270.045440987,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 29437471.437103014,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8527904.22701229,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12466695.947885074,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794043837456,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 18973642.33792427,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 22298093.344682638,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 614075.4248974711,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4002635.406888889,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 22789703.280035514,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 37565443.65199333,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 7891855.495549443,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 15828248.446019866,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794131355749,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 23340395.88053924,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 22543453.0534111,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 504242.0772633913,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 1752902.1941582032,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 16458448.043201491,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 24366191.19366349,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6653979.373692263,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 8970235.13747841,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794220753780,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 23652200.62334359,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 22519874.937345494,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 612886.8034147421,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4368056.318775978,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 22286047.28509569,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 37900311.37066495,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8280658.16235439,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 16529939.201923283,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794307335198,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 22810237.679793995,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 22046807.15288422,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 603183.9719059609,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4432970.024659431,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 22457790.521850854,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 38328169.697657436,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8381227.99140958,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 16555105.634303242,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794391544039,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 22494909.225755945,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 22495540.45694371,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 589299.0973769502,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4273316.418258392,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 22791098.58298402,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 38425681.44298529,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 7488064.822636929,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 15837139.623686904,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794479783333,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 18644055.459490467,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 16669918.299126305,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 493568.88033125486,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3384719.942452692,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18418469.378539648,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 30546513.26231431,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8340739.580756459,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12320820.640992118,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794565412524,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19086024.17340843,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18077802.48070159,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 499525.1925322003,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3459610.9487455897,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18369275.1795323,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 29895548.908043373,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8438465.848085038,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12229330.739423325,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794649592036,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 18902801.75940899,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18285045.941442076,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 488297.90633151744,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3358939.556040662,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18525362.279942736,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 29741205.34833716,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8559113.843035622,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12762376.425837286,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794737471328,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 31841587.823045477,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 29726871.266277403,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 743552.4026038907,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3240068.5422612987,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 24876860.86054523,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 41684659.54810944,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8103395.646517746,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10587891.147828234,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794824864975,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19486994.171664283,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18662353.114638753,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 485619.1413905068,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3300955.4976374437,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18578377.83779018,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 30116961.564628873,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8405419.306284865,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12477316.262528459,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1794914724730,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 26993545.199813467,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 29804053.762905557,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 748164.0422563357,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3186236.532153126,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 24737512.10268542,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 41833383.24121796,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 7718174.138035059,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10543592.95503095,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1794999490390,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 32569111.91833302,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 29650598.98971777,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 748148.4369000207,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3352186.3618106805,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 25345405.800321463,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 42691253.59177634,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8158138.473708504,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 11838724.5090745,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795085977716,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19939648.249123305,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 20271711.94188304,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 607205.581664984,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4082062.109117843,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 22865906.898229763,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 38345701.95622084,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 7980524.978811058,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 15614465.996909752,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795257065770,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 27792138.601415146,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 28800288.8902933,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 747814.4195423975,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3411663.056152212,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 24507226.97922876,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 43466550.52011552,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8255150.626470726,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 11877659.76817148,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795343744568,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 22076306.486337017,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 22462335.40620413,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 600090.3177663777,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4287101.901949643,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 23072500.54503007,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 37727538.678466804,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8979680.697317235,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 15881908.519456966,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795433722166,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 22446802.11018401,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 25030469.132310156,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 552889.5956053549,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 1786096.6513850596,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 17033759.518824514,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 25364696.527323887,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6641663.919396811,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 9479141.412711136,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795525724236,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 32288000.155918673,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 34609961.79158973,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 831155.5631640967,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4109176.890457663,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 33714054.23297865,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 52112407.43646137,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 12944314.218430856,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 22700830.06712098,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795607879104,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 31518363.815800596,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 31174310.284967434,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 687821.8651538913,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3162819.527627285,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 27802350.62703887,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 47188398.40711698,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 11115366.359885043,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 19164891.53047893,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795693839851,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 32471695.049727935,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 28747401.165764708,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 752120.2068947168,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3279250.967049209,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 25693444.94202356,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 43209794.13593877,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8635377.557695612,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10797418.175283281,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795779684408,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 18919576.07950716,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 20907787.70469149,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 458701.51051781717,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 1684021.4797565613,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 16082398.016682288,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 24052351.4777476,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6532129.989302385,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 8921403.626813473,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795864269727,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19215435.930300903,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18573459.08668797,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 489225.253948515,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3397100.9334959215,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18175251.285405476,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 30293912.334261943,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8550400.985147884,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12401166.095826097,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795951238771,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19653880.62300495,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18300812.651647598,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 493438.1417365956,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3269472.3021370317,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 17188066.239340756,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 29135626.637621153,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8537986.99566275,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 11579665.522476017,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796042430503,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 32139012.897722676,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 30185877.9368165,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 744500.248413377,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3202162.3637562688,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 25409681.17731526,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 41967762.05819916,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8034216.080465883,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10401540.85805557,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796156005060,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 20889104.173621204,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 20880913.67155145,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 471456.6000786659,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 1719213.400600591,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 16152709.820003679,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 24429260.394729152,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6684451.625810251,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 9014826.147826187,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796260984716,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 20171536.602905557,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 20233997.552666683,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 465218.59823734727,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 2169753.3989520925,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 16318693.488405123,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 23641674.4077571,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6362308.792768654,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10423552.086173313,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796356133460,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 28023523.458546445,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 28508528.636014532,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 752293.0147215392,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3297519.6096096747,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 25497590.829785813,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 43121472.78625655,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8338202.328134541,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10899099.002151953,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796469912346,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 29843994.72127818,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 30327392.177685488,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 761657.9233424066,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3472873.5712613664,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 26061482.572407972,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 40712098.24472196,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 7993317.143142867,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 11447955.564891996,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796555472555,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 31791996.54660548,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 33817375.61535646,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 796182.0875303466,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3676599.101940036,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 31516713.14285247,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 48481662.52156419,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 12106956.575014705,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 19561652.04874297,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796646350985,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 29907597.71975793,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 30206849.81574456,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 766611.8719747504,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3542846.248543465,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 26079524.23757422,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 43272472.12804863,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 9234153.25795885,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 13153543.639358057,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796738050033,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 27286212.84450504,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 28485586.789480716,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 696171.4857893119,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 2286860.3572583827,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 15231569.451707723,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 24813127.70362699,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6760244.86982206,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 7988525.361977688,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796923990418,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 27195778.496596236,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 31070710.73562054,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 748287.3062462743,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3294266.554272042,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 26012951.89630499,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 42035439.07469464,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8038952.979121532,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10016926.699125616,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797015532680,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19459224.678973716,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 17976049.950028945,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 481827.97223315603,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3234582.006364176,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18063127.58845158,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 29523837.227624524,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8567770.414430471,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 11965365.148310805,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797097086454,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 22516392.23180385,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 22206640.827731546,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 606763.8101730966,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4384524.998467221,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 22309856.977564525,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 37606770.3825139,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8816512.350226516,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 16294490.288711501,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797180948281,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 32403369.119790066,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 29265256.34165783,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 751639.1254615838,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3369025.4935646807,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 25393352.26002973,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 43063411.46959563,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 7932261.759500203,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 10694497.112777056,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797272136330,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 23256336.532797113,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 22357858.91361204,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 615165.8197073835,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4371732.51965782,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 22928712.313737955,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 37846351.19723912,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8583380.819648355,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 15630256.163774326,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797373594019,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 33713922.00598273,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 34351322.74554625,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 815956.9102420389,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3320304.579334171,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 32564588.074994367,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 51797956.95874223,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 12280137.497871116,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 20498436.553063266,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797429373380,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 28690393.967363287,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 32543793.285214152,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 735487.1324097364,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3218311.9478294575,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 30404054.605288446,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 49987767.76296262,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 11833561.76507785,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 21668796.26917836,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797498640162,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19305796.8047458,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 17652589.790909372,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 486441.3869262451,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 2436410.9576100516,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 14842460.302776068,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 25155838.44139192,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 7871104.26594597,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 9744139.632482456,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797584779912,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 22682263.820626248,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 22842049.78225727,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 614934.2677121233,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4450238.117027762,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 22114995.227643605,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 37937032.75348505,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8922125.777736247,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 16032789.31465712,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797670490839,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 24507356.571814716,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 21117744.43512259,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 486800.3395353074,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 1789130.1545330298,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 16889661.87382183,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 24797968.028855562,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6535087.042984043,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 9295177.564935366,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797757216182,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19329812.039837413,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18515804.69749262,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 490907.67548240564,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3483775.8653180413,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18219651.842918172,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 30209911.59668315,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8602823.115237808,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12569081.02644453,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797847196030,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 23133259.719902452,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 22515872.94527292,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 609643.2436646998,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4351410.912191641,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 22744504.232848693,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 38410499.12647143,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8424949.037542693,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 15963835.823240077,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797933041442,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19359609.96828432,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18206780.696473554,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 488746.9681816585,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3519738.326876583,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18497126.730224434,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 30080201.43437469,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8487262.303660309,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12212418.157273427,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798018006522,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 22483896.75103795,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 21506733.685039036,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 571222.7913786503,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4043039.395923957,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 21406998.422975585,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 36330034.077771805,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8658519.390729338,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 16328466.547364974,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798105557754,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19402515.809569802,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18479361.377869446,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 497542.5453760706,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3577405.2505606827,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18783019.605820134,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 29456873.114813853,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8311008.470594128,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12582251.613160359,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798192168652,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19268636.318338487,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18282409.50297005,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 483102.9635450032,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3315353.4446565746,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18201467.75546889,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 29246311.83446673,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8490267.4933678,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12407051.56079788,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798276967719,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 18815913.835692506,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18488655.70277324,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 489370.0253782706,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3321249.1301843994,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 18509849.83261368,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 29764004.565596063,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8498777.89007085,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12495671.661129318,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798364537232,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 38030338.729246266,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 34186814.2419517,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 814617.6438802704,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3688554.502884399,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 31472015.85390212,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 52894367.62773781,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 12498396.620134784,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 20774425.212301355,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798454407262,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 29488794.356464967,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 27501626.53355645,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 640703.0702399343,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 2124878.1737246197,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 21897652.113943387,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 37066951.24273263,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 7316625.342694819,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 9258509.779440152,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798539655344,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19209545.615153026,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 20445774.71887749,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 475659.28571328573,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 1753121.398944637,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 16787780.69033045,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 24165566.214712474,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 6266222.100632804,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 9102168.77887012,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798625564572,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 19443344.19341125,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18501120.44046618,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 486811.4118874967,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3123623.435589246,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 17942469.76201178,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 28816528.954253253,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8281566.289122492,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 11575311.980299128,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798711621152,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 18684431.854651425,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 18152067.35639916,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 494581.5016438121,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 3444334.270148195,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 17740114.64918881,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 30153165.786248993,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8443063.166343411,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 12184567.032064697,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798799614693,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 26727456.811334763,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 30983784.25769255,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 699398.8435072047,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 2127032.528985452,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 23578969.964984555,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 39639778.29974262,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 7335140.644391234,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 9167640.238550164,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798883484920,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.deserializePoint",
            "value": 21982085.100917473,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.KryoComparisonBenchmark.serializePoint",
            "value": 22703157.843947694,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.deserializePoint",
            "value": 603924.3907720277,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.ObjectStreamComparisonBenchmark.serializePoint",
            "value": 4365004.13064594,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializeLine",
            "value": 22399335.39814585,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.deserializePoint",
            "value": 38531518.79081973,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializeLine",
            "value": 8543474.589201024,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.persist.PersistBenchmark.serializePoint",
            "value": 15808632.273796154,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      }
    ]
  }
}