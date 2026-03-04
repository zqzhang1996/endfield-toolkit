function Home() {
  return (
    <div>
      <h1>欢迎使用 Endfield Toolkit</h1>
      <p style={{ marginTop: '12px', color: '#666', fontSize: '15px' }}>
        一个集成多个游戏工具的 Web 应用，帮助你更高效地管理游戏进程。
      </p>
      <h2 style={{ marginTop: '32px', marginBottom: '16px' }}>可用工具</h2>
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <li>📊 <strong>养成材料计算器</strong> — 计算角色养成所需材料</li>
        <li>⏱️ <strong>时间轴编辑器</strong> — 编辑和管理游戏时间轴</li>
      </ul>
    </div>
  )
}

export default Home
