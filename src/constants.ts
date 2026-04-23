export interface Project {
  title: string;
  problem: string;
  solution: string;
  approach: string;
  outcome: string;
  image?: string;
}

export interface ToolShowcase {
  tool: string;
  projects: Project[];
}

export const TOOL_DATA: ToolShowcase[] = [
  {
    tool: "Power BI",
    projects: [
      {
        title: "Bank Loan Customer Analysis Dashboard — Power BI",
        problem: "Financial institutions managing large loan portfolios struggle to monitor loan performance, identify default risks, and understand customer repayment behaviors across thousands of accounts. Without centralized visualization, banks cannot quickly identify which customer segments, geographic regions, or loan grades carry the highest risk.",
        solution: "Imported and merged two separate datasets (finance1 and finance2) into Power BI, created relationships between tables, and built an interactive dashboard with dynamic slicers allowing users to filter by year, loan grade, home ownership type, and month.",
        approach: "Data cleaning and transformation using Power Query. Created calculated measures using DAX formulas. Built interactive slicers for Year, Month, Grade, and Home Ownership filters. Designed multiple chart types: line charts, bar charts, pie charts, and stacked column charts.",
        outcome: "Discovered loan disbursements grew 118x from 2007 to 2012. Identified Grade A customers carry highest revolving balances. Found Source Verified customers made highest total payments (₹219.89M) vs Not Verified (₹109.27M).",
        image: "https://drive.google.com/file/d/1pidvnvqr4-hs_kq6WwUyaV_7nvwM10Bp/view?usp=drive_link"
      }
    ]
  },
  {
    tool: "Tableau",
    projects: [
      {
        title: "Bank Loan Status Dashboard — Tableau",
        problem: "The challenge was creating a cleaner, more presentation-ready visualization that could be shared with senior management without overwhelming them with visual clutter. Previous dashboards suffered from excessive color usage that distracted from the actual data insights.",
        solution: "Redesigned the entire dashboard in Tableau with a clean white background, deliberately minimizing color usage to only highlight the most critical data points. Added interactive filters for Months, Years, Loan Grade, and Home Ownership.",
        approach: "Set geographic role for addr_state column to enable state-level analysis. Built 5 interactive visualizations with consistent formatting. Used calculated fields for DTI percentage formatting. Applied filter actions between charts for cross-filtering capability.",
        outcome: "Produced a presentation-ready dashboard rated 8.5/10 for professional quality. Eliminated visual clutter by switching from multi-color to strategic, minimal color usage. Total Amount: ₹445.60M, Average DTI Ratio: 13.32%.",
        image: "/src/Tableau Dashboard.jpg"
      }
    ]
  },
  {
    tool: "Excel",
    projects: [
      {
        title: "Bank Loan Customer Analysis Dashboard — Microsoft Excel",
        problem: "A bank needed to analyze its entire loan portfolio to understand customer repayment patterns, identify high-risk loan segments, and monitor portfolio performance across multiple dimensions — all within a tool accessible to non-technical business users.",
        solution: "Imported raw CSV data into Excel, performed thorough data cleaning including handling missing values, standardizing date formats, and removing duplicates. Built an interactive dashboard using Pivot Tables, Pivot Charts, and Slicers.",
        approach: "Data cleaning: Removed duplicates, handled null values, standardized formats. Created multiple Pivot Tables for each KPI. Built 5 chart types: Line, Bar, Pie, Stacked Column, and Horizontal Bar. Added interactive Slicers for Year, Month, Grade, and Home Ownership filtering.",
        outcome: "Identified loan portfolio grew 118x from 2007 to 2012. Revealed 17.4% default rate across the portfolio. Enabled slice-and-dice analysis across Year, Month, Grade, and Home Ownership simultaneously.",
        image: "/src/Excel Dashboard.jpg"
      }
    ]
  },
  {
    tool: "SQL",
    projects: [
      {
        title: "Bank Loan Status SQL Analysis — MySQL Workbench",
        problem: "While visual dashboards provide excellent visualization, real-world companies need to query data programmatically to enable automated reporting and integration. The challenge was replicating all 5 dashboard KPIs using pure SQL queries to ensure data consistency between the database and the visual reports.",
        solution: "Created a MySQL database from scratch, imported both CSV files as separate tables, established relationships between tables using the id column, and wrote optimized SQL queries to replicate all 5 KPIs plus 4 additional summary metrics.",
        approach: "Created database: CREATE DATABASE BANK_LOAN_STATUS. Used INNER JOIN to combine finance1 and finance2 on id column. Applied SUBSTRING(issue_d, 7, 4) to extract year. Used aggregate functions: SUM, COUNT, AVG for calculations. Applied GROUP BY and ORDER BY.",
        outcome: "Successfully replicated all 5 dashboard KPIs in SQL. Confirmed total portfolio: 39,717 unique loans. Total funded amount: ₹445.60M. Average DTI ratio: 13.32%. Identified and resolved real-world SQL challenges including date format issues.",
        image: "/src/SQL.jpg"
      }
    ]
  }
];

export const BANK_LOAN_DATA = [
  { month: 'Jan', approved: 2400, rejected: 1600 },
  { month: 'Feb', approved: 1398, rejected: 1602 },
  { month: 'Mar', approved: 9800, rejected: 2200 },
  { month: 'Apr', approved: 3908, rejected: 1128 },
  { month: 'May', approved: 4800, rejected: 2100 },
  { month: 'Jun', approved: 3800, rejected: 2500 },
  { month: 'Jul', approved: 4300, rejected: 1800 },
  { month: 'Aug', approved: 5200, rejected: 2100 },
  { month: 'Sep', approved: 6100, rejected: 1900 },
  { month: 'Oct', approved: 5800, rejected: 2300 },
  { month: 'Nov', approved: 7200, rejected: 1500 },
  { month: 'Dec', approved: 8500, rejected: 1200 },
];
