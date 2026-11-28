const dayStart = (time) => new Date(time).setHours(0, 0, 0, 0);

// "Today", "Yesterday" or "3 days ago" for the Date Added column
export const addedLabel = (time) => {
    const days = Math.round((dayStart(Date.now()) - dayStart(time)) / 86400000);
    if (days <= 0) return 'Today';
    return days === 1 ? 'Yesterday' : `${days} days ago`;
};
