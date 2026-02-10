const db = require("../db");

exports.getLeaderboard = async (req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT agentName, SUM(saleAmount) AS total_sales, SUM(dealCount) AS total_deals
      FROM Sale
      GROUP BY agentName
      ORDER BY total_sales DESC
    `);

    let rank = 1;
    let previousSales = null;
    const leaderboard = rows.map((agent, index) => {
      if (previousSales !== null && agent.total_sales < previousSales) {
        rank = index + 1;
      }
      previousSales = agent.total_sales;

      return {
        rank,
        agent_name: agent.agentName,
        total_sales: Number(agent.total_sales),
        total_deals: Number(agent.total_deals),
      };
    });

    res.json(leaderboard);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch leaderboard" });
  }
};
