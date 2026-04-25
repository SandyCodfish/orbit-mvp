export function StatusBar() {
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  return (
    <div className="px-4 pt-2 pb-1 flex justify-between t-label">
      <span>{time}</span>
      <span>•••• 5G ◼◼◼</span>
    </div>
  );
}
