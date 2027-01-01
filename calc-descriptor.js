'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "se-vab-sjuklon",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "SE",
    "jurisdiction": "Sweden (Försäkringskassan / Regeringen)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-01",
    "authority": "Regeringskansliet / SCB & Försäkringskassan — Sjuklönelagen (1991:1047) & Socialförsäkringsbalken (2026 PBB = SEK 59,200)",
    "officialUrl": "https://www.forsakringskassan.se/privatperson/foralder/vard-av-barn-vab",
    "checkedAt": "2027-01-01",
    "timeZone": "Europe/Stockholm",
    "sources": [
      "Regeringskansliet / SCB — Prisbasbelopp 2026 = SEK 59,200 (7.5 PBB VAB ceiling = SEK 444,000/yr [SEK 37,000/mo]; 10 PBB Sjukpenning SGI ceiling = SEK 592,000/yr [SEK 49,333.33/mo]).",
      "Försäkringskassan & Sjuklönelagen (1991:1047) — Employer Sjuklön days 1–14: 80% of lost wages minus Karensavdrag (20% of average weekly sjuklön; waived under 5-day relapse rule / återinsjuknanderegeln; capped at earned gross sjuklön under spärrregeln).",
      "Socialförsäkringsbalken (13 kap. & 28 kap.) — VAB (tillfällig föräldrapenning): statutory 0.97 × 0.80 = 77.6% of SGI up to 7.5 PBB divided by 260 workdays/yr (alongside the ~80% simplified headline benchmark)."
    ],
    "exclusions": [
      "Collective bargaining agreements (kollektivavtal) with supplemental sick pay above statutory 80% or alternative divisor conventions are excluded.",
      "Does not compute municipal/state progressive income tax tables (skattetabell) or Försäkringskassan part-day VAB (25%/50%/75%) split scheduling."
    ],
    "assumptions": [
      "All SEK amounts use exact BigInt integer öre (1 SEK = 100 öre) with HALF_UP rounding to 2 decimal places.",
      "Standard 5-workday week (260 workdays/year, 52 weeks/year) is used for weekly Sjuklön and workday VAB proration; Day 15+ Försäkringskassan Sjukpenning reference uses 365 calendar days/year."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "se-vab-sjuklon-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "se2026"
    }
  ],
  "format": {
    "currency": "SEK",
    "moneyDigits": 2,
    "decimal": ".",
    "group": " ",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "monthlySalarySek",
      "type": "money",
      "min": "100",
      "max": "50000000",
      "default": "40000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "sickWorkdays",
      "type": "integer",
      "min": "0",
      "max": "10",
      "default": "5",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "vabDays",
      "type": "integer",
      "min": "0",
      "max": "120",
      "default": "3",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "relapseWithin5Days",
      "type": "enum",
      "options": [
        "false",
        "true"
      ],
      "default": "false",
      "privacy": "private",
      "required": true
    },
    {
      "id": "vabFormula",
      "type": "enum",
      "options": [
        "statutory_776",
        "approx_80"
      ],
      "default": "statutory_776",
      "privacy": "private",
      "required": true
    },
    {
      "id": "applyTaxEstimate",
      "type": "enum",
      "options": [
        "false",
        "true"
      ],
      "default": "false",
      "privacy": "private",
      "required": true
    },
    {
      "id": "taxRatePct",
      "type": "integer",
      "min": "0",
      "max": "65",
      "default": "30",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "se2026": {
      "zero": "0",
      "one": "1",
      "five": "5",
      "six": "6",
      "twelve": "12",
      "twenty": "20",
      "fiftyTwo": "52",
      "eighty": "80",
      "hundred": "100",
      "twoSixty": "260",
      "sevenSevenSix": "776",
      "twentySixThousand": "26000",
      "twoSixtyThousand": "260000",
      "threeSixtyFiveThousand": "365000",
      "pbb2026Ore": "5920000",
      "vabCap2026Ore": "44400000",
      "sgiCap2026Ore": "59200000",
      "validBoolTable": {
        "true": "1",
        "false": "1"
      },
      "isTrueTable": {
        "true": "1",
        "false": "0"
      },
      "validFormulaTable": {
        "statutory_776": "1",
        "approx_80": "1"
      },
      "isApprox80Table": {
        "statutory_776": "0",
        "approx_80": "1"
      }
    }
  },
  "nodes": [
    {
      "id": "guardSalary",
      "op": "round.clamp",
      "args": [
        "$in.monthlySalarySek"
      ],
      "hardMin": "100",
      "hardMax": "50000000",
      "errorField": "monthlySalarySek"
    },
    {
      "id": "guardSickDays",
      "op": "round.clamp",
      "args": [
        "$in.sickWorkdays"
      ],
      "hardMin": "0",
      "hardMax": "10",
      "errorField": "sickWorkdays"
    },
    {
      "id": "guardVabDays",
      "op": "round.clamp",
      "args": [
        "$in.vabDays"
      ],
      "hardMin": "0",
      "hardMax": "120",
      "errorField": "vabDays"
    },
    {
      "id": "relapseValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validBoolTable",
        "$in.relapseWithin5Days"
      ]
    },
    {
      "id": "guardRelapse",
      "op": "round.clamp",
      "args": [
        "$n.relapseValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "relapseWithin5Days"
    },
    {
      "id": "formulaValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validFormulaTable",
        "$in.vabFormula"
      ]
    },
    {
      "id": "guardFormula",
      "op": "round.clamp",
      "args": [
        "$n.formulaValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "vabFormula"
    },
    {
      "id": "taxToggleValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validBoolTable",
        "$in.applyTaxEstimate"
      ]
    },
    {
      "id": "guardTaxToggle",
      "op": "round.clamp",
      "args": [
        "$n.taxToggleValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "applyTaxEstimate"
    },
    {
      "id": "guardTaxRate",
      "op": "round.clamp",
      "args": [
        "$in.taxRatePct"
      ],
      "hardMin": "0",
      "hardMax": "65",
      "errorField": "taxRatePct"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "pbb2026Sek",
      "op": "math.add",
      "args": [
        "$p.pbb2026Ore",
        "$p.zero"
      ]
    },
    {
      "id": "vabCap2026Sek",
      "op": "math.add",
      "args": [
        "$p.vabCap2026Ore",
        "$p.zero"
      ]
    },
    {
      "id": "sgiCap2026Sek",
      "op": "math.add",
      "args": [
        "$p.sgiCap2026Ore",
        "$p.zero"
      ]
    },
    {
      "id": "annualSalarySek",
      "op": "math.mul",
      "args": [
        "$in.monthlySalarySek",
        "$p.twelve"
      ],
      "requires": [
        "$n.guardSalary"
      ]
    },
    {
      "id": "weeklySalarySek",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualSalarySek",
        "$p.one",
        "$p.fiftyTwo"
      ]
    },
    {
      "id": "weeklySickPaySek",
      "op": "math.mulDivRound",
      "args": [
        "$n.weeklySalarySek",
        "$p.eighty",
        "$p.hundred"
      ]
    },
    {
      "id": "fullKarensavdragSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.weeklySickPaySek",
        "$p.twenty",
        "$p.hundred"
      ]
    },
    {
      "id": "sickSalaryDeductionSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.weeklySalarySek",
        "$in.sickWorkdays",
        "$p.five"
      ],
      "requires": [
        "$n.guardSickDays"
      ]
    },
    {
      "id": "grossEmployerSickPaySek",
      "op": "math.mulDivRound",
      "args": [
        "$n.sickSalaryDeductionSek",
        "$p.eighty",
        "$p.hundred"
      ]
    },
    {
      "id": "hasSickDays",
      "op": "logic.gt",
      "args": [
        "$in.sickWorkdays",
        "$p.zero"
      ],
      "requires": [
        "$n.guardSickDays"
      ]
    },
    {
      "id": "relapseNum",
      "op": "lookup.exact",
      "args": [
        "$p.isTrueTable",
        "$in.relapseWithin5Days"
      ],
      "requires": [
        "$n.guardRelapse"
      ]
    },
    {
      "id": "isRelapseFlag",
      "op": "logic.eq",
      "args": [
        "$n.relapseNum",
        "$p.one"
      ]
    },
    {
      "id": "isRelapseWaived",
      "op": "logic.and",
      "args": [
        "$n.isRelapseFlag",
        "$n.hasSickDays"
      ]
    },
    {
      "id": "notRelapse",
      "op": "logic.not",
      "args": [
        "$n.isRelapseFlag"
      ]
    },
    {
      "id": "karensExceedsGross",
      "op": "logic.gt",
      "args": [
        "$n.fullKarensavdragSek",
        "$n.grossEmployerSickPaySek"
      ]
    },
    {
      "id": "karensCappedPre",
      "op": "logic.and",
      "args": [
        "$n.notRelapse",
        "$n.hasSickDays"
      ]
    },
    {
      "id": "karensCappedBySparr",
      "op": "logic.and",
      "args": [
        "$n.karensCappedPre",
        "$n.karensExceedsGross"
      ]
    },
    {
      "id": "sparrCappedKarens",
      "op": "math.min",
      "args": [
        "$n.fullKarensavdragSek",
        "$n.grossEmployerSickPaySek"
      ]
    },
    {
      "id": "shouldChargeKarens",
      "op": "logic.and",
      "args": [
        "$n.hasSickDays",
        "$n.notRelapse"
      ]
    },
    {
      "id": "appliedKarensavdragSek",
      "op": "logic.if",
      "args": [
        "$n.shouldChargeKarens",
        "$n.sparrCappedKarens",
        "$n.zeroVal"
      ]
    },
    {
      "id": "netEmployerSickPaySek",
      "op": "math.sub",
      "args": [
        "$n.grossEmployerSickPaySek",
        "$n.appliedKarensavdragSek"
      ]
    },
    {
      "id": "sickNetPayImpactSek",
      "op": "math.sub",
      "args": [
        "$n.sickSalaryDeductionSek",
        "$n.netEmployerSickPaySek"
      ]
    },
    {
      "id": "needsMedicalCert",
      "op": "logic.gte",
      "args": [
        "$in.sickWorkdays",
        "$p.six"
      ],
      "requires": [
        "$n.guardSickDays"
      ]
    },
    {
      "id": "vabCappedAnnualSek",
      "op": "math.min",
      "args": [
        "$n.annualSalarySek",
        "$n.vabCap2026Sek"
      ]
    },
    {
      "id": "vabIsCapped",
      "op": "logic.gt",
      "args": [
        "$n.annualSalarySek",
        "$n.vabCap2026Sek"
      ]
    },
    {
      "id": "vabDailyStatutorySek",
      "op": "math.mulDivRound",
      "args": [
        "$n.vabCappedAnnualSek",
        "$p.sevenSevenSix",
        "$p.twoSixtyThousand"
      ]
    },
    {
      "id": "vabDailyApprox80Sek",
      "op": "math.mulDivRound",
      "args": [
        "$n.vabCappedAnnualSek",
        "$p.eighty",
        "$p.twentySixThousand"
      ]
    },
    {
      "id": "approx80Num",
      "op": "lookup.exact",
      "args": [
        "$p.isApprox80Table",
        "$in.vabFormula"
      ],
      "requires": [
        "$n.guardFormula"
      ]
    },
    {
      "id": "isApprox80Mode",
      "op": "logic.eq",
      "args": [
        "$n.approx80Num",
        "$p.one"
      ]
    },
    {
      "id": "vabDailySelectedSek",
      "op": "logic.if",
      "args": [
        "$n.isApprox80Mode",
        "$n.vabDailyApprox80Sek",
        "$n.vabDailyStatutorySek"
      ]
    },
    {
      "id": "vabTotalStatutorySek",
      "op": "math.mul",
      "args": [
        "$n.vabDailyStatutorySek",
        "$in.vabDays"
      ],
      "requires": [
        "$n.guardVabDays"
      ]
    },
    {
      "id": "vabTotalApprox80Sek",
      "op": "math.mul",
      "args": [
        "$n.vabDailyApprox80Sek",
        "$in.vabDays"
      ],
      "requires": [
        "$n.guardVabDays"
      ]
    },
    {
      "id": "vabTotalBenefitSek",
      "op": "math.mul",
      "args": [
        "$n.vabDailySelectedSek",
        "$in.vabDays"
      ],
      "requires": [
        "$n.guardVabDays"
      ]
    },
    {
      "id": "vabSalaryDeductionSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualSalarySek",
        "$in.vabDays",
        "$p.twoSixty"
      ],
      "requires": [
        "$n.guardVabDays"
      ]
    },
    {
      "id": "vabNetPayImpactSek",
      "op": "math.sub",
      "args": [
        "$n.vabSalaryDeductionSek",
        "$n.vabTotalBenefitSek"
      ]
    },
    {
      "id": "sgiCappedAnnualSek",
      "op": "math.min",
      "args": [
        "$n.annualSalarySek",
        "$n.sgiCap2026Sek"
      ]
    },
    {
      "id": "fkSjukpenningDailySek",
      "op": "math.mulDivRound",
      "args": [
        "$n.sgiCappedAnnualSek",
        "$p.sevenSevenSix",
        "$p.threeSixtyFiveThousand"
      ]
    },
    {
      "id": "totalSalaryDeductionSek",
      "op": "math.add",
      "args": [
        "$n.sickSalaryDeductionSek",
        "$n.vabSalaryDeductionSek"
      ]
    },
    {
      "id": "totalBenefitsGrossSek",
      "op": "math.add",
      "args": [
        "$n.netEmployerSickPaySek",
        "$n.vabTotalBenefitSek"
      ]
    },
    {
      "id": "totalNetPayLossSek",
      "op": "math.sub",
      "args": [
        "$n.totalSalaryDeductionSek",
        "$n.totalBenefitsGrossSek"
      ]
    },
    {
      "id": "rawMonthlyGrossWithFk",
      "op": "math.sub",
      "args": [
        "$in.monthlySalarySek",
        "$n.totalNetPayLossSek"
      ]
    },
    {
      "id": "estimatedMonthlyGrossWithFkSek",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.rawMonthlyGrossWithFk"
      ]
    },
    {
      "id": "taxToggleNum",
      "op": "lookup.exact",
      "args": [
        "$p.isTrueTable",
        "$in.applyTaxEstimate"
      ],
      "requires": [
        "$n.guardTaxToggle"
      ]
    },
    {
      "id": "isTaxApplied",
      "op": "logic.eq",
      "args": [
        "$n.taxToggleNum",
        "$p.one"
      ]
    },
    {
      "id": "rawEstTaxSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.estimatedMonthlyGrossWithFkSek",
        "$in.taxRatePct",
        "$p.hundred"
      ],
      "requires": [
        "$n.guardTaxRate"
      ]
    },
    {
      "id": "estTaxSek",
      "op": "logic.if",
      "args": [
        "$n.isTaxApplied",
        "$n.rawEstTaxSek",
        "$n.zeroVal"
      ]
    },
    {
      "id": "estNetAfterTaxSek",
      "op": "math.sub",
      "args": [
        "$n.estimatedMonthlyGrossWithFkSek",
        "$n.estTaxSek"
      ]
    }
  ],
  "outputs": [
    {
      "id": "pbb2026Sek",
      "ref": "$n.pbb2026Sek",
      "type": "money",
      "primary": false
    },
    {
      "id": "vabCap2026Sek",
      "ref": "$n.vabCap2026Sek",
      "type": "money",
      "primary": false
    },
    {
      "id": "sgiCap2026Sek",
      "ref": "$n.sgiCap2026Sek",
      "type": "money",
      "primary": false
    },
    {
      "id": "annualSalarySek",
      "ref": "$n.annualSalarySek",
      "type": "money",
      "primary": false
    },
    {
      "id": "weeklySalarySek",
      "ref": "$n.weeklySalarySek",
      "type": "money",
      "primary": false
    },
    {
      "id": "weeklySickPaySek",
      "ref": "$n.weeklySickPaySek",
      "type": "money",
      "primary": false
    },
    {
      "id": "fullKarensavdragSek",
      "ref": "$n.fullKarensavdragSek",
      "type": "money",
      "primary": false
    },
    {
      "id": "sickSalaryDeductionSek",
      "ref": "$n.sickSalaryDeductionSek",
      "type": "money",
      "primary": false
    },
    {
      "id": "grossEmployerSickPaySek",
      "ref": "$n.grossEmployerSickPaySek",
      "type": "money",
      "primary": false
    },
    {
      "id": "isRelapseWaived",
      "ref": "$n.isRelapseWaived",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "karensCappedBySparr",
      "ref": "$n.karensCappedBySparr",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "appliedKarensavdragSek",
      "ref": "$n.appliedKarensavdragSek",
      "type": "money",
      "primary": false
    },
    {
      "id": "netEmployerSickPaySek",
      "ref": "$n.netEmployerSickPaySek",
      "type": "money",
      "primary": true
    },
    {
      "id": "sickNetPayImpactSek",
      "ref": "$n.sickNetPayImpactSek",
      "type": "money",
      "primary": false
    },
    {
      "id": "needsMedicalCert",
      "ref": "$n.needsMedicalCert",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "vabCappedAnnualSek",
      "ref": "$n.vabCappedAnnualSek",
      "type": "money",
      "primary": false
    },
    {
      "id": "vabIsCapped",
      "ref": "$n.vabIsCapped",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "vabDailyStatutorySek",
      "ref": "$n.vabDailyStatutorySek",
      "type": "money",
      "primary": false
    },
    {
      "id": "vabDailyApprox80Sek",
      "ref": "$n.vabDailyApprox80Sek",
      "type": "money",
      "primary": false
    },
    {
      "id": "vabDailySelectedSek",
      "ref": "$n.vabDailySelectedSek",
      "type": "money",
      "primary": false
    },
    {
      "id": "vabTotalStatutorySek",
      "ref": "$n.vabTotalStatutorySek",
      "type": "money",
      "primary": false
    },
    {
      "id": "vabTotalApprox80Sek",
      "ref": "$n.vabTotalApprox80Sek",
      "type": "money",
      "primary": false
    },
    {
      "id": "vabTotalBenefitSek",
      "ref": "$n.vabTotalBenefitSek",
      "type": "money",
      "primary": false
    },
    {
      "id": "vabSalaryDeductionSek",
      "ref": "$n.vabSalaryDeductionSek",
      "type": "money",
      "primary": false
    },
    {
      "id": "vabNetPayImpactSek",
      "ref": "$n.vabNetPayImpactSek",
      "type": "money",
      "primary": false
    },
    {
      "id": "sgiCappedAnnualSek",
      "ref": "$n.sgiCappedAnnualSek",
      "type": "money",
      "primary": false
    },
    {
      "id": "fkSjukpenningDailySek",
      "ref": "$n.fkSjukpenningDailySek",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalSalaryDeductionSek",
      "ref": "$n.totalSalaryDeductionSek",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalBenefitsGrossSek",
      "ref": "$n.totalBenefitsGrossSek",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalNetPayLossSek",
      "ref": "$n.totalNetPayLossSek",
      "type": "money",
      "primary": false
    },
    {
      "id": "estimatedMonthlyGrossWithFkSek",
      "ref": "$n.estimatedMonthlyGrossWithFkSek",
      "type": "money",
      "primary": false
    },
    {
      "id": "estTaxSek",
      "ref": "$n.estTaxSek",
      "type": "money",
      "primary": false
    },
    {
      "id": "estNetAfterTaxSek",
      "ref": "$n.estNetAfterTaxSek",
      "type": "money",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
