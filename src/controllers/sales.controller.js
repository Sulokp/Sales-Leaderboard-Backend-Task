const db = require("../db");

exports.createSale = async (req, res) => {
  try {
    const { agentName, saleAmount, dealCount } = req.body;

    if (!agentName || !saleAmount || !dealCount) {
      return res.status(400).json({ message: "Missing fields" });
    }

    await db.execute(
      "INSERT INTO Sale (agentName, saleAmount, dealCount) VALUES (?, ?, ?)",
      [agentName, saleAmount, dealCount]
    );

    res.status(200).json({ message: "Sale added successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add sale" });
  }
};
