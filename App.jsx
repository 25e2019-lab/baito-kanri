import { useEffect, useState } from 'react';

function App() {
  const [shifts, setShifts] = useState(() => {
    const saved = localStorage.getItem('baito-shifts');
    return saved ? JSON.parse(saved) : [];
  });
  const [date, setDate] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [wage, setWage] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem('baito-shifts', JSON.stringify(shifts));
  }, [shifts]);

  function saveShift(e) {
    e.preventDefault();

    if (!date || !start || !end || !wage) {
      alert('すべて入力してください。');
      return;
    }

    if (end <= start || Number(wage) <= 0) {
      alert('時間と時給を正しく入力してください。');
      return;
    }

    const shift = {
      id: editId || Date.now(),
      date,
      start,
      end,
      wage: Number(wage)
    };

    if (editId) {
      setShifts(shifts.map((item) => item.id === editId ? shift : item));
      setEditId(null);
    } else {
      setShifts([...shifts, shift]);
    }

    setDate('');
    setStart('');
    setEnd('');
    setWage('');
  }

  function editShift(shift) {
    setDate(shift.date);
    setStart(shift.start);
    setEnd(shift.end);
    setWage(String(shift.wage));
    setEditId(shift.id);
  }

  function deleteShift(id) {
    if (window.confirm('このシフトを削除しますか？')) {
      setShifts(shifts.filter((item) => item.id !== id));
      if (editId === id) {
        setEditId(null);
        setDate('');
        setStart('');
        setEnd('');
        setWage('');
      }
    }
  }

  function getSalary(shift) {
    const startTime = shift.start.split(':').map(Number);
    const endTime = shift.end.split(':').map(Number);
    const minutes = (endTime[0] * 60 + endTime[1]) - (startTime[0] * 60 + startTime[1]);
    return Math.round((minutes / 60) * shift.wage);
  }

  const totalSalary = shifts.reduce((total, shift) => total + getSalary(shift), 0);

  return (
    <main className="container">
      <h1>アルバイト管理アプリ</h1>
      <p className="description">シフトと給料をかんたんに管理できます。</p>

      <section className="panel">
        <h2>{editId ? 'シフトを編集' : 'シフトを登録'}</h2>
        <form onSubmit={saveShift}>
          <label>日付
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <div className="time-row">
            <label>開始時間
              <input type="time" value={start} onChange={(e) => setStart(e.target.value)} />
            </label>
            <label>終了時間
              <input type="time" value={end} onChange={(e) => setEnd(e.target.value)} />
            </label>
          </div>
          <label>時給（円）
            <input type="number" min="1" value={wage} onChange={(e) => setWage(e.target.value)} placeholder="例：1100" />
          </label>
          <button className="save-button" type="submit">{editId ? '更新する' : '登録する'}</button>
          {editId && <button className="cancel-button" type="button" onClick={() => {
            setEditId(null);
            setDate('');
            setStart('');
            setEnd('');
            setWage('');
          }}>キャンセル</button>}
        </form>
      </section>

      <section className="panel">
        <h2>シフト一覧</h2>
        {shifts.length === 0 ? (
          <p className="empty">まだシフトがありません。</p>
        ) : (
          <div className="shift-list">
            {shifts.map((shift) => (
              <div className="shift-item" key={shift.id}>
                <div>
                  <strong>{shift.date}</strong>
                  <p>{shift.start} ～ {shift.end}</p>
                  <p>時給：{shift.wage.toLocaleString()}円</p>
                  <p className="salary">給料：約 {getSalary(shift).toLocaleString()}円</p>
                </div>
                <div className="actions">
                  <button type="button" onClick={() => editShift(shift)}>編集</button>
                  <button className="delete-button" type="button" onClick={() => deleteShift(shift.id)}>削除</button>
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="total">給料の合計：約 {totalSalary.toLocaleString()}円</div>
      </section>
      <p className="note">※ データはこのブラウザに自動保存されます。</p>
    </main>
  );
}

export default App;
