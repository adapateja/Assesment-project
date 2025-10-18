// popularityScore = unique friends count + (total hobbies shared with friends * 0.5)
export function computePopularity(user, friendDocs) {
  const uniqueFriendsCount = new Set(user.friends || []).size;
  let sharedHobbiesCount = 0;
  const userHobbies = new Set((user.hobbies || []).map((h) => h.toLowerCase()));

  for (const f of friendDocs) {
    for (const h of f.hobbies || []) {
      if (userHobbies.has(String(h).toLowerCase())) sharedHobbiesCount++;
    }
  }

  return uniqueFriendsCount + sharedHobbiesCount * 0.5;
}
