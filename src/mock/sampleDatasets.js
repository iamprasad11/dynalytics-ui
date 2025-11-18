// // src/mock/sampleDatasets.js
// export const DATASETS = [
//   {
//     id: "project_mgmt",
//     label: "Project Management (Excel)",
//     meta: {
//       datasetName: "project_management.xlsx",
//       sourceType: "Excel",
//       health: "At Risk",
//       healthColor: "amber",
//       lastScan: "2025-03-29",
//       records: "50 tasks",
//     },
//     overview: {
//       title: "Sprint & task overview",
//       story:
//         "Sprint 7 is 40% slower than baseline due to blocked dependencies on 'API Completion'. 34% of critical effort is currently blocked across Sprints 2, 4 and 7.",
//       bullets: [
//         "Eve and Alice are over capacity relative to team average workload.",
//         "Low-priority items still consume 20% of total effort this month.",
//       ],
//     },
//     anomalies: [
//       {
//         severity: "red",
//         title: "12 tasks blocked for > 7 days",
//         detail:
//           "Mostly in Sprints 2 & 4, depending on 'API Completion' and 'Requirement Approval'.",
//       },
//       {
//         severity: "amber",
//         title: "Critical work clustered on Eve & Alice",
//         detail: "Rebalancing 3 tasks would reduce risk score by ~22%.",
//       },
//       {
//         severity: "yellow",
//         title: "Performance-related work delayed",
//         detail: "Performance optimization tasks pushed to late sprints.",
//       },
//     ],
//     metrics: [
//       {
//         label: "Avg Cycle Time",
//         value: "10.1 d",
//         subtext: "▼ 1.2 d vs last sprint",
//       },
//       {
//         label: "Blocked Effort",
//         value: "332 h",
//         subtext: "▲ 5% vs last sprint",
//       },
//       {
//         label: "Top Bottleneck",
//         value: "Eve",
//         subtext: "▲ 333 h across 15 tasks",
//       },
//     ],
//     trends: [
//       "sparkline: blocked tasks over time",
//       "bar: effort by sprint",
//     ],
//     dataPeek: {
//       columns: ["Activity", "Assignee", "Status", "Effort (h)"],
//       rows: [
//         ["Setup CI/CD", "Eve", "Blocked", 30],
//         ["Performance Optimization", "Alice", "Completed", 24],
//         ["Integration Testing", "Frank", "In Progress", 18],
//       ],
//     },
//     whyQuestions: [
//       "Why is Sprint 2 so blocked?",
//       "Why is Eve overloaded?",
//       "What happens if API Completion slips?",
//     ],
//     suggestedQuestion: "What should we fix first to recover the schedule?",
//   },
//   {
//     id: "supply_chain",
//     label: "Supply Chain (CSV)",
//     meta: {
//       datasetName: "shipments_q1_2025.csv",
//       sourceType: "CSV",
//       health: "At Risk",
//       healthColor: "amber",
//       lastScan: "2025-03-10",
//       records: "12,480 shipments",
//     },
//     overview: {
//       title: "Logistics & delay overview",
//       story:
//         "Average door-to-door lead time increased from 5.2 → 7.0 days in the last 4 weeks. 62% of delays are concentrated on shipments routed through Warehouse WH-07.",
//       bullets: [
//         "FastLine Logistics accounts for 41% of late deliveries.",
//         "China → EU lanes via WH-07 show the highest delay and cost variability.",
//       ],
//     },
//     anomalies: [
//       {
//         severity: "red",
//         title: "324 shipments delayed > 10 days",
//         detail: "Mostly China → EU lanes via WH-07 using FastLine Logistics.",
//       },
//       {
//         severity: "amber",
//         title: "12 SKUs with stockout risk",
//         detail:
//           "Reorder point violated for high-demand items in DC-Mumbai and DC-Berlin.",
//       },
//       {
//         severity: "yellow",
//         title: "Air freight cost spike",
//         detail: "Average cost per kg up 28% vs last quarter.",
//       },
//     ],
//     metrics: [
//       {
//         label: "Avg Lead Time",
//         value: "7.0 d",
//         subtext: "▲ +1.8 d vs baseline",
//       },
//       {
//         label: "On-time Delivery",
//         value: "82%",
//         subtext: "▼ -6% vs last month",
//       },
//       {
//         label: "High-Risk Shipments",
//         value: "512",
//         subtext: "▲ more than target",
//       },
//     ],
//     trends: [
//       "sparkline: lead time over last 12 weeks",
//       "bar: delayed shipments by carrier/route",
//     ],
//     dataPeek: {
//       columns: [
//         "Origin",
//         "Destination",
//         "Status",
//         "Carrier",
//         "Lead Time (d)",
//         "Cost (USD)",
//       ],
//       rows: [
//         ["CN-SH", "DE-HAM", "Delayed", "FastLine", 14, 3200],
//         ["IN-MAA", "US-LAX", "On-time", "OceanGlobal", 6, 1450],
//         ["CN-SZ", "FR-LEH", "Delayed", "FastLine", 11, 2980],
//       ],
//     },
//     whyQuestions: [
//       "Why are delays clustering around Warehouse WH-07?",
//       "Which routes drive most demurrage costs?",
//       "What happens if we switch carrier for CN→EU lanes?",
//     ],
//     suggestedQuestion:
//       "Which 3 routes should we fix first to recover service levels?",
//   },
//   {
//     id: "employee_hr",
//     label: "Employee / HR (Excel)",
//     meta: {
//       datasetName: "employee_org_2025.xlsx",
//       sourceType: "Excel",
//       health: "Mixed",
//       healthColor: "yellow",
//       lastScan: "2025-03-05",
//       records: "342 employees",
//     },
//     overview: {
//       title: "Org & engagement overview",
//       story:
//         "Engineering has the highest average performance but also the highest attrition risk. Employees with 6–18 months tenure show unusually low engagement in 3 squads.",
//       bullets: [
//         "Time-to-promotion is skewed: median 32 months with outliers > 60 months in Support.",
//         "Two squads show persistently low engagement over 3 consecutive surveys.",
//       ],
//     },
//     anomalies: [
//       {
//         severity: "red",
//         title: "14 employees flagged with high attrition risk",
//         detail: "9 in Backend Engineering, 3 in Support, 2 in Sales.",
//       },
//       {
//         severity: "amber",
//         title: "Squads with low engagement",
//         detail:
//           "Squads 'Phoenix' and 'Orion' below 60% engagement for 3 consecutive surveys.",
//       },
//       {
//         severity: "yellow",
//         title: "Promotion backlog",
//         detail:
//           "23 employees appear eligible by tenure & performance but not promoted in > 2 years.",
//       },
//     ],
//     metrics: [
//       {
//         label: "Avg Engagement",
//         value: "72 / 100",
//         subtext: "▼ -4 vs last survey",
//       },
//       {
//         label: "High Attrition Risk",
//         value: "14",
//         subtext: "▲ at-risk employees",
//       },
//       {
//         label: "Median Tenure",
//         value: "28 months",
//         subtext: "",
//       },
//     ],
//     trends: [
//       "sparkline: engagement by quarter",
//       "bar: attrition risk by department",
//     ],
//     dataPeek: {
//       columns: ["Name", "Dept", "Role", "Perf", "Engagement", "Attrition Risk"],
//       rows: [
//         ["Alice", "Engineering", "Senior Backend Eng", 4.5, 61, "High"],
//         ["Bob", "Support", "Support Engineer", 3.8, 58, "Medium"],
//         ["Eve", "Sales", "AE", 4.2, 76, "Low"],
//       ],
//     },
//     whyQuestions: [
//       "Why is attrition risk so high in Backend Engineering?",
//       "Are compensation gaps correlated with attrition risk?",
//       "Which managers have the most high-risk reports?",
//     ],
//     suggestedQuestion:
//       "Which employees are most at risk of leaving in the next 6 months and why?",
//   },
//   {
//     id: "api_logs",
//     label: "API Logs (JSON)",
//     meta: {
//       datasetName: "gateway_logs_2025_03.json",
//       sourceType: "JSON",
//       health: "Critical",
//       healthColor: "red",
//       lastScan: "2025-03-15T10:23Z",
//       records: "185,420 log events",
//     },
//     overview: {
//       title: "Error & latency overview",
//       story:
//         "Payment-related endpoints show error spikes correlated with latency > 800 ms. 73% of 'insufficient_funds' failures come from a small segment of high-frequency users.",
//       bullets: [
//         "Auth service has a mild increase in 401s from a single mobile client version.",
//         "Downstream dependency 'payments-core' is responsible for 65% of elevated latency.",
//       ],
//     },
//     anomalies: [
//       {
//         severity: "red",
//         title: "Latency spikes on /payments/charge",
//         detail: "P95 latency > 900 ms during 03:00–04:00 UTC across 4 days.",
//       },
//       {
//         severity: "amber",
//         title: "Burst of 'insufficient_funds' errors",
//         detail: "Mostly from region 'IN' with a specific card BIN pattern.",
//       },
//       {
//         severity: "yellow",
//         title: "401 errors from legacy mobile client",
//         detail: "Client v1.4.2 shows rising auth failures vs other versions.",
//       },
//     ],
//     metrics: [
//       {
//         label: "P95 Latency (charge)",
//         value: "910 ms",
//         subtext: "▲ +210 ms vs baseline",
//       },
//       {
//         label: "Error Rate (payments)",
//         value: "3.4%",
//         subtext: "▲ +2.1 pts",
//       },
//       {
//         label: "Top Error",
//         value: "insufficient_funds",
//         subtext: "▲ 2,341 occurrences",
//       },
//     ],
//     trends: [
//       "sparkline: error rate over 24h",
//       "bar: latency by service/endpoint",
//     ],
//     dataPeek: {
//       columns: ["Timestamp", "Level", "Service", "Endpoint", "Status"],
//       rows: [
//         ["2025-03-15T03:12:01Z", "ERROR", "payments", "/charge", "500"],
//         ["2025-03-15T03:12:03Z", "ERROR", "payments", "/charge", "502"],
//         ["2025-03-15T03:12:08Z", "WARN", "auth", "/login", "401"],
//       ],
//     },
//     whyQuestions: [
//       "Why do latency spikes align with error bursts on /payments/charge?",
//       "Are specific regions or card BINs driving the issues?",
//       "Which downstream dependency contributes most to elevated latency?",
//     ],
//     suggestedQuestion:
//       "Find logs where payments failed due to insufficient funds and summarize patterns.",
//   },
//   {
//     id: "mongo_tickets",
//     label: "Support Tickets (Mongo JSON)",
//     meta: {
//       datasetName: "support_tickets_dump.json",
//       sourceType: "MongoDB JSON",
//       health: "At Risk",
//       healthColor: "amber",
//       lastScan: "2025-03-18",
//       records: "4,320 tickets",
//     },
//     overview: {
//       title: "Support queue overview",
//       story:
//         "High-priority tickets referencing 'payment failed' and 'login issues' are piling up beyond SLA. A few customers generate a disproportionate volume of repeated tickets.",
//       bullets: [
//         "Resolution time for 'billing' category tickets increased by ~35%.",
//         "Chat channel has better CSAT than email for similar issues.",
//       ],
//     },
//     anomalies: [
//       {
//         severity: "red",
//         title: "78 high-priority tickets breaching SLA",
//         detail:
//           "Mostly in 'billing' and 'login' categories, many linked to the same root incidents.",
//       },
//       {
//         severity: "amber",
//         title: "Customers with repeated tickets",
//         detail: "Top 10 customers created 23% of all tickets this week.",
//       },
//       {
//         severity: "yellow",
//         title: "Low CSAT pockets",
//         detail:
//           "Certain time windows and regions show systematically lower CSAT.",
//       },
//     ],
//     metrics: [
//       {
//         label: "Avg First Response",
//         value: "2.4 h",
//         subtext: "▲ +0.8 h vs target",
//       },
//       {
//         label: "Tickets Breaching SLA",
//         value: "78",
//         subtext: "▲ high priority",
//       },
//       {
//         label: "CSAT (last 7d)",
//         value: "4.1 / 5",
//         subtext: "▼ -0.3 vs prior week",
//       },
//     ],
//     trends: [
//       "sparkline: open tickets over time",
//       "bar: tickets by category/channel",
//     ],
//     dataPeek: {
//       columns: ["Ticket ID", "Customer", "Category", "Priority", "Status"],
//       rows: [
//         ["TCK-1042", "Acme Corp", "Billing", "High", "Open"],
//         ["TCK-1043", "Globex", "Login", "High", "In Progress"],
//         ["TCK-1044", "Initech", "Feature Request", "Low", "Closed"],
//       ],
//     },
//     whyQuestions: [
//       "Why are billing tickets breaching SLA?",
//       "Which customers create repeated tickets about the same issue?",
//       "Are certain channels or time windows correlated with low CSAT?",
//     ],
//     suggestedQuestion:
//       "What are the biggest bottlenecks in the support process this week?",
//   },
// ];

// src/mock/sampleDatasets.js

export const DATASETS = [
  {
    id: "project_mgmt",
    label: "Project Management (Excel)",
    meta: {
      datasetName: "project_management.xlsx",
      sourceType: "Excel",
      health: "At Risk",
      healthColor: "amber",
      lastScan: "2025-03-29",
      records: "50 tasks",
    },
    overview: {
      title: "Sprint & task overview",
      story:
        "Sprint 7 is 40% slower than baseline due to blocked dependencies on 'API Completion'. 34% of critical effort is currently blocked across Sprints 2, 4 and 7.",
      bullets: [
        "Eve and Alice are over capacity relative to team average workload.",
        "Low-priority items still consume 20% of total effort this month.",
      ],
    },
    anomalies: [
      {
        severity: "red",
        title: "12 tasks blocked for > 7 days",
        detail:
          "Mostly in Sprints 2 & 4, depending on 'API Completion' and 'Requirement Approval'.",
      },
      {
        severity: "amber",
        title: "Critical work clustered on Eve & Alice",
        detail: "Rebalancing 3 tasks would reduce risk score by ~22%.",
      },
      {
        severity: "yellow",
        title: "Performance-related work delayed",
        detail: "Performance optimization tasks pushed to late sprints.",
      },
    ],
    metrics: [
      {
        label: "Avg Cycle Time",
        value: "10.1 d",
        subtext: "▼ 1.2 d vs last sprint",
      },
      {
        label: "Blocked Effort",
        value: "332 h",
        subtext: "▲ 5% vs last sprint",
      },
      {
        label: "Top Bottleneck",
        value: "Eve",
        subtext: "▲ 333 h across 15 tasks",
      },
    ],
    // trends now as objects, with some dummy points
    trends: [
      {
        id: "blocked_tasks_over_time",
        title: "Blocked tasks over last 8 days",
        kind: "line",
        description: "Count of blocked tasks each day.",
        xField: "day",
        yField: "blocked_tasks",
        series: [
          {
            label: "Blocked tasks",
            points: [
              { x: "Day 1", y: 2 },
              { x: "Day 2", y: 5 },
              { x: "Day 3", y: 4 },
              { x: "Day 4", y: 7 },
              { x: "Day 5", y: 6 },
              { x: "Day 6", y: 3 },
              { x: "Day 7", y: 5 },
              { x: "Day 8", y: 4 },
            ],
          },
        ],
      },
      {
        id: "effort_by_sprint",
        title: "Effort by sprint",
        kind: "bar",
        description: "Total effort hours per sprint.",
        xField: "sprint",
        yField: "effort_hours",
        series: [
          {
            label: "Effort (h)",
            points: [
              { x: "Sprint 1", y: 120 },
              { x: "Sprint 2", y: 140 },
              { x: "Sprint 3", y: 110 },
              { x: "Sprint 4", y: 160 },
            ],
          },
        ],
      },
    ],
    dataPeek: {
      columns: ["Activity", "Assignee", "Status", "Effort (h)"],
      rows: [
        ["Setup CI/CD", "Eve", "Blocked", 30],
        ["Performance Optimization", "Alice", "Completed", 24],
        ["Integration Testing", "Frank", "In Progress", 18],
      ],
    },
    whyQuestions: [
      "Why is Sprint 2 so blocked?",
      "Why is Eve overloaded?",
      "What happens if API Completion slips?",
    ],
    suggestedQuestion: "What should we fix first to recover the schedule?",
  },

  {
    id: "supply_chain",
    label: "Supply Chain (CSV)",
    meta: {
      datasetName: "shipments_q1_2025.csv",
      sourceType: "CSV",
      health: "At Risk",
      healthColor: "amber",
      lastScan: "2025-03-10",
      records: "12,480 shipments",
    },
    overview: {
      title: "Logistics & delay overview",
      story:
        "Average door-to-door lead time increased from 5.2 → 7.0 days in the last 4 weeks. 62% of delays are concentrated on shipments routed through Warehouse WH-07.",
      bullets: [
        "FastLine Logistics accounts for 41% of late deliveries.",
        "China → EU lanes via WH-07 show the highest delay and cost variability.",
      ],
    },
    anomalies: [
      {
        severity: "red",
        title: "324 shipments delayed > 10 days",
        detail: "Mostly China → EU lanes via WH-07 using FastLine Logistics.",
      },
      {
        severity: "amber",
        title: "12 SKUs with stockout risk",
        detail:
          "Reorder point violated for high-demand items in DC-Mumbai and DC-Berlin.",
      },
      {
        severity: "yellow",
        title: "Air freight cost spike",
        detail: "Average cost per kg up 28% vs last quarter.",
      },
    ],
    metrics: [
      {
        label: "Avg Lead Time",
        value: "7.0 d",
        subtext: "▲ +1.8 d vs baseline",
      },
      {
        label: "On-time Delivery",
        value: "82%",
        subtext: "▼ -6% vs last month",
      },
      {
        label: "High-Risk Shipments",
        value: "512",
        subtext: "▲ more than target",
      },
    ],
    // 🔥 Here we use exactly your dummy trend
    trends: [
      {
        id: "lead_time_over_time",
        title: "Lead time (last 8 weeks)",
        kind: "line",
        description: "Average door-to-door lead time in days.",
        xField: "week",
        yField: "lead_time_days",
        series: [
          {
            label: "Lead time",
            points: [
              { x: "2025-W01", y: 5.1 },
              { x: "2025-W02", y: 5.4 },
              { x: "2025-W03", y: 6.2 },
              { x: "2025-W04", y: 6.8 },
              { x: "2025-W05", y: 7.0 },
              { x: "2025-W06", y: 6.9 },
              { x: "2025-W07", y: 7.1 },
              { x: "2025-W08", y: 6.7 },
            ],
          },
        ],
      },
      {
        id: "delayed_by_route",
        title: "Delayed shipments by route",
        kind: "bar",
        description: "Count of delayed shipments by major route.",
        xField: "route",
        yField: "delayed_shipments",
        series: [
          {
            label: "Delayed",
            points: [
              { x: "CN → EU (WH-07)", y: 324 },
              { x: "IN → US", y: 120 },
              { x: "CN → US", y: 88 },
              { x: "EU → US", y: 64 },
            ],
          },
        ],
      },
    ],
    dataPeek: {
      columns: [
        "Origin",
        "Destination",
        "Status",
        "Carrier",
        "Lead Time (d)",
        "Cost (USD)",
      ],
      rows: [
        ["CN-SH", "DE-HAM", "Delayed", "FastLine", 14, 3200],
        ["IN-MAA", "US-LAX", "On-time", "OceanGlobal", 6, 1450],
        ["CN-SZ", "FR-LEH", "Delayed", "FastLine", 11, 2980],
      ],
    },
    whyQuestions: [
      "Why are delays clustering around Warehouse WH-07?",
      "Which routes drive most demurrage costs?",
      "What happens if we switch carrier for CN→EU lanes?",
    ],
    suggestedQuestion:
      "Which 3 routes should we fix first to recover service levels?",
  },

  {
    id: "employee_hr",
    label: "Employee / HR (Excel)",
    meta: {
      datasetName: "employee_org_2025.xlsx",
      sourceType: "Excel",
      health: "Mixed",
      healthColor: "yellow",
      lastScan: "2025-03-05",
      records: "342 employees",
    },
    overview: {
      title: "Org & engagement overview",
      story:
        "Engineering has the highest average performance but also the highest attrition risk. Employees with 6–18 months tenure show unusually low engagement in 3 squads.",
      bullets: [
        "Time-to-promotion is skewed: median 32 months with outliers > 60 months in Support.",
        "Two squads show persistently low engagement over 3 consecutive surveys.",
      ],
    },
    anomalies: [
      {
        severity: "red",
        title: "14 employees flagged with high attrition risk",
        detail: "9 in Backend Engineering, 3 in Support, 2 in Sales.",
      },
      {
        severity: "amber",
        title: "Squads with low engagement",
        detail:
          "Squads 'Phoenix' and 'Orion' below 60% engagement for 3 consecutive surveys.",
      },
      {
        severity: "yellow",
        title: "Promotion backlog",
        detail:
          "23 employees appear eligible by tenure & performance but not promoted in > 2 years.",
      },
    ],
    metrics: [
      {
        label: "Avg Engagement",
        value: "72 / 100",
        subtext: "▼ -4 vs last survey",
      },
      {
        label: "High Attrition Risk",
        value: "14",
        subtext: "▲ at-risk employees",
      },
      {
        label: "Median Tenure",
        value: "28 months",
        subtext: "",
      },
    ],
    trends: [
      {
        id: "engagement_by_quarter",
        title: "Engagement by quarter",
        kind: "line",
        description: "Average engagement score across the organization.",
        xField: "quarter",
        yField: "engagement",
        series: [
          {
            label: "Engagement",
            points: [
              { x: "2024-Q2", y: 76 },
              { x: "2024-Q3", y: 75 },
              { x: "2024-Q4", y: 74 },
              { x: "2025-Q1", y: 72 },
            ],
          },
        ],
      },
      {
        id: "attrition_risk_by_dept",
        title: "Attrition risk by department",
        kind: "bar",
        description: "Count of high-risk employees by department.",
        xField: "department",
        yField: "high_risk_count",
        series: [
          {
            label: "High risk employees",
            points: [
              { x: "Backend Eng", y: 9 },
              { x: "Support", y: 3 },
              { x: "Sales", y: 2 },
            ],
          },
        ],
      },
    ],
    dataPeek: {
      columns: ["Name", "Dept", "Role", "Perf", "Engagement", "Attrition Risk"],
      rows: [
        ["Alice", "Engineering", "Senior Backend Eng", 4.5, 61, "High"],
        ["Bob", "Support", "Support Engineer", 3.8, 58, "Medium"],
        ["Eve", "Sales", "AE", 4.2, 76, "Low"],
      ],
    },
    whyQuestions: [
      "Why is attrition risk so high in Backend Engineering?",
      "Are compensation gaps correlated with attrition risk?",
      "Which managers have the most high-risk reports?",
    ],
    suggestedQuestion:
      "Which employees are most at risk of leaving in the next 6 months and why?",
  },

  {
    id: "api_logs",
    label: "API Logs (JSON)",
    meta: {
      datasetName: "gateway_logs_2025_03.json",
      sourceType: "JSON",
      health: "Critical",
      healthColor: "red",
      lastScan: "2025-03-15T10:23Z",
      records: "185,420 log events",
    },
    overview: {
      title: "Error & latency overview",
      story:
        "Payment-related endpoints show error spikes correlated with latency > 800 ms. 73% of 'insufficient_funds' failures come from a small segment of high-frequency users.",
      bullets: [
        "Auth service has a mild increase in 401s from a single mobile client version.",
        "Downstream dependency 'payments-core' is responsible for 65% of elevated latency.",
      ],
    },
    anomalies: [
      {
        severity: "red",
        title: "Latency spikes on /payments/charge",
        detail: "P95 latency > 900 ms during 03:00–04:00 UTC across 4 days.",
      },
      {
        severity: "amber",
        title: "Burst of 'insufficient_funds' errors",
        detail: "Mostly from region 'IN' with a specific card BIN pattern.",
      },
      {
        severity: "yellow",
        title: "401 errors from legacy mobile client",
        detail: "Client v1.4.2 shows rising auth failures vs other versions.",
      },
    ],
    metrics: [
      {
        label: "P95 Latency (charge)",
        value: "910 ms",
        subtext: "▲ +210 ms vs baseline",
      },
      {
        label: "Error Rate (payments)",
        value: "3.4%",
        subtext: "▲ +2.1 pts",
      },
      {
        label: "Top Error",
        value: "insufficient_funds",
        subtext: "▲ 2,341 occurrences",
      },
    ],
    trends: [
      {
        id: "error_rate_over_24h",
        title: "Error rate over 24h",
        kind: "line",
        description: "Overall error rate across services over the last 24 hours.",
        xField: "hour",
        yField: "error_rate",
        series: [
          {
            label: "Error rate (%)",
            points: [
              { x: "00:00", y: 1.2 },
              { x: "03:00", y: 3.4 },
              { x: "06:00", y: 2.1 },
              { x: "09:00", y: 1.8 },
              { x: "12:00", y: 1.5 },
              { x: "15:00", y: 2.7 },
              { x: "18:00", y: 2.2 },
              { x: "21:00", y: 1.9 },
            ],
          },
        ],
      },
      {
        id: "latency_by_service",
        title: "Latency by service",
        kind: "bar",
        description: "P95 latency by core service.",
        xField: "service",
        yField: "p95_ms",
        series: [
          {
            label: "P95 latency (ms)",
            points: [
              { x: "payments", y: 910 },
              { x: "auth", y: 450 },
              { x: "orders", y: 520 },
            ],
          },
        ],
      },
    ],
    dataPeek: {
      columns: ["Timestamp", "Level", "Service", "Endpoint", "Status"],
      rows: [
        ["2025-03-15T03:12:01Z", "ERROR", "payments", "/charge", "500"],
        ["2025-03-15T03:12:03Z", "ERROR", "payments", "/charge", "502"],
        ["2025-03-15T03:12:08Z", "WARN", "auth", "/login", "401"],
      ],
    },
    whyQuestions: [
      "Why do latency spikes align with error bursts on /payments/charge?",
      "Are specific regions or card BINs driving the issues?",
      "Which downstream dependency contributes most to elevated latency?",
    ],
    suggestedQuestion:
      "Find logs where payments failed due to insufficient funds and summarize patterns.",
  },

  {
    id: "mongo_tickets",
    label: "Support Tickets (Mongo JSON)",
    meta: {
      datasetName: "support_tickets_dump.json",
      sourceType: "MongoDB JSON",
      health: "At Risk",
      healthColor: "amber",
      lastScan: "2025-03-18",
      records: "4,320 tickets",
    },
    overview: {
      title: "Support queue overview",
      story:
        "High-priority tickets referencing 'payment failed' and 'login issues' are piling up beyond SLA. A few customers generate a disproportionate volume of repeated tickets.",
      bullets: [
        "Resolution time for 'billing' category tickets increased by ~35%.",
        "Chat channel has better CSAT than email for similar issues.",
      ],
    },
    anomalies: [
      {
        severity: "red",
        title: "78 high-priority tickets breaching SLA",
        detail:
          "Mostly in 'billing' and 'login' categories, many linked to the same root incidents.",
      },
      {
        severity: "amber",
        title: "Customers with repeated tickets",
        detail: "Top 10 customers created 23% of all tickets this week.",
      },
      {
        severity: "yellow",
        title: "Low CSAT pockets",
        detail:
          "Certain time windows and regions show systematically lower CSAT.",
      },
    ],
    metrics: [
      {
        label: "Avg First Response",
        value: "2.4 h",
        subtext: "▲ +0.8 h vs target",
      },
      {
        label: "Tickets Breaching SLA",
        value: "78",
        subtext: "▲ high priority",
      },
      {
        label: "CSAT (last 7d)",
        value: "4.1 / 5",
        subtext: "▼ -0.3 vs prior week",
      },
    ],
    trends: [
      {
        id: "open_tickets_over_time",
        title: "Open tickets over time",
        kind: "line",
        description: "Number of open tickets in the last 7 days.",
        xField: "day",
        yField: "open_tickets",
        series: [
          {
            label: "Open tickets",
            points: [
              { x: "Mon", y: 180 },
              { x: "Tue", y: 200 },
              { x: "Wed", y: 220 },
              { x: "Thu", y: 210 },
              { x: "Fri", y: 230 },
              { x: "Sat", y: 190 },
              { x: "Sun", y: 170 },
            ],
          },
        ],
      },
      {
        id: "tickets_by_channel",
        title: "Tickets by channel",
        kind: "bar",
        description: "Ticket volume by support channel.",
        xField: "channel",
        yField: "tickets",
        series: [
          {
            label: "Tickets",
            points: [
              { x: "Email", y: 2100 },
              { x: "Chat", y: 1400 },
              { x: "Phone", y: 820 },
            ],
          },
        ],
      },
    ],
    dataPeek: {
      columns: ["Ticket ID", "Customer", "Category", "Priority", "Status"],
      rows: [
        ["TCK-1042", "Acme Corp", "Billing", "High", "Open"],
        ["TCK-1043", "Globex", "Login", "High", "In Progress"],
        ["TCK-1044", "Initech", "Feature Request", "Low", "Closed"],
      ],
    },
    whyQuestions: [
      "Why are billing tickets breaching SLA?",
      "Which customers create repeated tickets about the same issue?",
      "Are certain channels or time windows correlated with low CSAT?",
    ],
    suggestedQuestion:
      "What are the biggest bottlenecks in the support process this week?",
  },
];

