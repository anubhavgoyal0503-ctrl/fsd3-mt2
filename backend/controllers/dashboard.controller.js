const Item = require("../models/Item");

exports.getDashboard = async (_req, res) => {
  try {
    const [totalReports, lostItems, foundItems, openReports, returnedItems] =
      await Promise.all([
        Item.countDocuments(),
        Item.countDocuments({ reportType: "Lost" }),
        Item.countDocuments({ reportType: "Found" }),
        Item.countDocuments({ status: "Open" }),
        Item.countDocuments({ status: "Returned" }),
      ]);

    res.status(200).json({
      totalReports,
      lostItems,
      foundItems,
      openReports,
      returnedItems,
    });
  } catch (_error) {
    res.status(500).json({ message: "Unable to fetch dashboard statistics" });
  }
};
