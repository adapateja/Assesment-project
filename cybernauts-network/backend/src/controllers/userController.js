import User from "../models/User.js";
import { computePopularity } from "../utils/popularity.js";

// Helpers
async function recalcAndSave(user) {
  const friendDocs = await User.find({ id: { $in: user.friends } });
  user.popularityScore = computePopularity(user, friendDocs);
  await user.save();

  for (const f of friendDocs) {
    const friendFriendsDocs = await User.find({ id: { $in: f.friends } });
    f.popularityScore = computePopularity(f, friendFriendsDocs);
    await f.save();
  }
}

// Controllers
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    next(err);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const { username, age, hobbies } = req.body;
    if (!username || typeof age !== "number" || !Array.isArray(hobbies)) {
      return res
        .status(400)
        .json({ message: "Validation error: username, age, hobbies required" });
    }
    const user = new User({ username, age, hobbies });
    await user.save();
    await recalcAndSave(user);
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const payload = req.body;
    const user = await User.findOne({ id });
    if (!user) return res.status(404).json({ message: "User not found" });

    ["username", "age", "hobbies"].forEach((k) => {
      if (payload[k] !== undefined) user[k] = payload[k];
    });

    await recalcAndSave(user);
    res.json(user);
  } catch (err) {
    next(err);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findOne({ id });
    if (!user) return res.status(404).json({ message: "User not found" });

    const linked = await User.findOne({ friends: id });
    if (linked) {
      return res
        .status(409)
        .json({
          message:
            "Conflict: user still linked as friend to others. Unlink first.",
        });
    }

    await user.deleteOne();
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
};

export const linkFriend = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { friendId } = req.body;
    if (!friendId) return res.status(400).json({ message: "friendId required" });
    if (friendId === id)
      return res.status(400).json({ message: "Cannot friend yourself" });

    const user = await User.findOne({ id });
    const friend = await User.findOne({ id: friendId });
    if (!user || !friend)
      return res.status(404).json({ message: "User or friend not found" });

    const alreadyLinked =
      user.friends.includes(friendId) || friend.friends.includes(id);
    if (alreadyLinked)
      return res
        .status(409)
        .json({ message: "Relationship conflict: already linked" });

    user.friends.push(friendId);
    friend.friends.push(id);

    await recalcAndSave(user);
    await recalcAndSave(friend);

    res.status(201).json({ message: "Linked", user, friend });
  } catch (err) {
    next(err);
  }
};

export const unlinkFriend = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { friendId } = req.body;
    if (!friendId) return res.status(400).json({ message: "friendId required" });

    const user = await User.findOne({ id });
    const friend = await User.findOne({ id: friendId });
    if (!user || !friend)
      return res.status(404).json({ message: "User or friend not found" });

    user.friends = user.friends.filter((x) => x !== friendId);
    friend.friends = friend.friends.filter((x) => x !== id);

    await recalcAndSave(user);
    await recalcAndSave(friend);

    res.json({ message: "Unlinked" });
  } catch (err) {
    next(err);
  }
};

export const getGraph = async (req, res, next) => {
  try {
    const users = await User.find();
    const edges = [];
    const seen = new Set();

    for (const u of users) {
      for (const fId of u.friends || []) {
        const key = [u.id, fId].sort().join("--");
        if (!seen.has(key)) {
          seen.add(key);
          edges.push({ source: u.id, target: fId });
        }
      }
    }
    res.json({ users, edges });
  } catch (err) {
    next(err);
  }
};
