const User = require("../models/User");
const Build = require("../models/Build");

const getDashboard = async (req, res) => {
  try {
    const [user, builds] = await Promise.all([
      User.findById(req.user._id),
      Build.find({ user: req.user._id })
        .sort({ createdAt: -1 }) // most recent first
        .limit(3)
        .select("name components createdAt"),
    ]);

    const totalBuildsCount = await Build.countDocuments({ user: req.user._id });

    res.status(200).json({
      name: user.name,
      cartCount: user.cart.length,
      wishlistCount: user.wishlist.length,
      buildsCount: totalBuildsCount,
      recentBuilds: builds,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { getDashboard };