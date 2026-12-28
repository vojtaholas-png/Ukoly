// ============================================================
// ROZPIS ÚKOLŮ V KANCELÁŘI – každý rok jedna položka.
// Prohození služby: přepiš u daného týdne jméno (Pavla / Eva / Radek).
// "-" znamená, že se úkol v tom týdnu nedělá.
// Nový rok: přidej další blok (např. 2028) – appka si rok vybere
// podle dnešního data a nabídne přepínač roků.
// start = pondělí prvního týdne (RRRR-MM-DD), termíny se dopočítají samy.
// ============================================================
window.ROZPIS_VERZE = '2026-12-28';
window.SCHEDULES = {
  2027: {
    start: '2027-01-04',
    weeks: [
    {"w":1,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"Radek","lednice":"-","skartovacka":"-"},
    {"w":2,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"-","lednice":"Pavla","skartovacka":"-"},
    {"w":3,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"Eva","lednice":"-","skartovacka":"-"},
    {"w":4,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"-","lednice":"-","skartovacka":"Radek"},
    {"w":5,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"Pavla","lednice":"-","skartovacka":"-"},
    {"w":6,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"-","lednice":"Eva","skartovacka":"-"},
    {"w":7,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"Radek","lednice":"-","skartovacka":"-"},
    {"w":8,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"-","lednice":"-","skartovacka":"Pavla"},
    {"w":9,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"Eva","lednice":"-","skartovacka":"-"},
    {"w":10,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"-","lednice":"Radek","skartovacka":"-"},
    {"w":11,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"Pavla","lednice":"-","skartovacka":"-"},
    {"w":12,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"-","lednice":"-","skartovacka":"Eva"},
    {"w":13,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"Radek","lednice":"-","skartovacka":"-"},
    {"w":14,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"-","lednice":"Pavla","skartovacka":"-"},
    {"w":15,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"Eva","lednice":"-","skartovacka":"-"},
    {"w":16,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"-","lednice":"-","skartovacka":"Radek"},
    {"w":17,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"Pavla","lednice":"-","skartovacka":"-"},
    {"w":18,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"-","lednice":"Eva","skartovacka":"-"},
    {"w":19,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"Radek","lednice":"-","skartovacka":"-"},
    {"w":20,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"-","lednice":"-","skartovacka":"Pavla"},
    {"w":21,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"Eva","lednice":"-","skartovacka":"-"},
    {"w":22,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"-","lednice":"Radek","skartovacka":"-"},
    {"w":23,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"Pavla","lednice":"-","skartovacka":"-"},
    {"w":24,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"-","lednice":"-","skartovacka":"Eva"},
    {"w":25,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"Radek","lednice":"-","skartovacka":"-"},
    {"w":26,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"-","lednice":"-","skartovacka":"-"},
    {"w":27,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"Eva","lednice":"-","skartovacka":"-"},
    {"w":28,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"-","lednice":"Radek","skartovacka":"-"},
    {"w":29,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"Pavla","lednice":"-","skartovacka":"-"},
    {"w":30,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"-","lednice":"-","skartovacka":"Eva"},
    {"w":31,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"Radek","lednice":"-","skartovacka":"-"},
    {"w":32,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"-","lednice":"Pavla","skartovacka":"-"},
    {"w":33,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"Eva","lednice":"-","skartovacka":"-"},
    {"w":34,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"-","lednice":"-","skartovacka":"Radek"},
    {"w":35,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"Pavla","lednice":"-","skartovacka":"-"},
    {"w":36,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"-","lednice":"Eva","skartovacka":"-"},
    {"w":37,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"Radek","lednice":"-","skartovacka":"-"},
    {"w":38,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"-","lednice":"-","skartovacka":"Pavla"},
    {"w":39,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"Eva","lednice":"-","skartovacka":"-"},
    {"w":40,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"-","lednice":"Radek","skartovacka":"-"},
    {"w":41,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"Pavla","lednice":"-","skartovacka":"-"},
    {"w":42,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"-","lednice":"-","skartovacka":"Eva"},
    {"w":43,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"Radek","lednice":"-","skartovacka":"-"},
    {"w":44,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"-","lednice":"Pavla","skartovacka":"-"},
    {"w":45,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"Eva","lednice":"-","skartovacka":"-"},
    {"w":46,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"-","lednice":"-","skartovacka":"Radek"},
    {"w":47,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"Pavla","lednice":"-","skartovacka":"-"},
    {"w":48,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"-","lednice":"Eva","skartovacka":"-"},
    {"w":49,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"Radek","lednice":"-","skartovacka":"-"},
    {"w":50,"vysavani":"Eva","wc":"Radek","kos":"Pavla","prach":"-","lednice":"-","skartovacka":"Pavla"},
    {"w":51,"vysavani":"Radek","wc":"Pavla","kos":"Eva","prach":"Eva","lednice":"-","skartovacka":"-"},
    {"w":52,"vysavani":"Pavla","wc":"Eva","kos":"Radek","prach":"-","lednice":"-","skartovacka":"-"}
    ]
  }
};
