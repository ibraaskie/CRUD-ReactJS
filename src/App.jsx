import { useState, useEffect } from 'react'

function App() {
  const [subs, setSubs] = useState(() => {
    const saved = localStorage.getItem("subsData")
    const initialValue = JSON.parse(saved)
    return initialValue || []
  })

  const [form, setForm] = useState({ name: "", price: "", category: "Hiburan", id: null })
  const [isEditing, setIsEditing] = useState(false)
  const [filterType, setFilterType] = useState("Semua")

  useEffect(() => {
    localStorage.setItem("subsData", JSON.stringify(subs))
  }, [subs])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!form.name || !form.price) return alert("Mohon lengkapi data.")

    if (isEditing) {
      const updatedSubs = subs.map((item) => 
        item.id === form.id ? { ...form, price: Number(form.price) } : item
      )
      setSubs(updatedSubs)
      setIsEditing(false)
    } else {
      const newSub = { 
        id: Date.now(), 
        name: form.name, 
        price: Number(form.price),
        category: form.category 
      }
      setSubs([...subs, newSub])
    }

    setForm({ name: "", price: "", category: "Hiburan", id: null })
  }

  const handleDelete = (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus data langganan ini?")) {
      const filtered = subs.filter((item) => item.id !== id)
      setSubs(filtered)
    }

  }
  const handleEdit = (item) => {
    setForm(item)
    setIsEditing(true)
  }

  const displayedSubs = filterType === "Semua" 
    ? subs 
    : subs.filter((item) => item.category === filterType)

  const totalExpense = displayedSubs.reduce((total, item) => total + item.price, 0)

  return (
    <div style={{ 
      fontFamily: "'Inter', sans-serif",
      background: "#f5f5f5", 
      minHeight: "100vh",
      padding: "40px 20px",
      color: "#111827"
    }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        
        {/* TITLE */}
        <div style={{ marginBottom: "30px" }}>
          <h1 style={{ fontSize: "1.8rem", fontWeight: "bold", margin: "0 0 10px 0" }}>Langganan Saya</h1>
          <p style={{ margin: 0, color: "#6b7280" }}>Kelola semua subscription kamu di sini</p>
        </div>

        {/* CARD TOTAL */}
        <div style={{ 
          background: "white", 
          padding: "25px", 
          borderRadius: "12px", 
          marginBottom: "30px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
        }}>
          <p style={{ margin: "0 0 10px 0", fontSize: "0.9rem", color: "#6b7280", fontWeight: "500" }}>TOTAL/BULAN</p>
          <h2 style={{ margin: "0 0 5px 0", fontSize: "2.5rem", fontWeight: "bold" }}>
            Rp {totalExpense.toLocaleString('id-ID')}
          </h2>
          <p style={{ margin: 0, color: "#6b7280" }}>{displayedSubs.length} langganan</p>
        </div>

        {/* FORM INPUT (Horizontal Style) */}
        <div style={{ 
          background: "white", 
          padding: "25px", 
          borderRadius: "12px", 
          marginBottom: "30px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
        }}>
          <h3 style={{ margin: "0 0 20px 0", fontSize: "1.1rem", fontWeight: "bold" }}>
            {isEditing ? "Edit Langganan" : "Tambah Langganan"}
          </h3>
          <form onSubmit={handleSubmit} style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
            <input 
              type="text" name="name" placeholder="Nama layanan" value={form.name} onChange={handleChange}
              style={{ flex: "2 1 250px", padding: "12px 15px", borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "1rem" }}
            />
            <input 
              type="number" name="price" step="1000" placeholder="Harga" value={form.price} onChange={handleChange}
              style={{ flex: "1 1 150px", padding: "12px 15px", borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "1rem" }}
            />
            <select 
              name="category" value={form.category} onChange={handleChange}
              style={{ flex: "1 1 150px", padding: "12px 15px", borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "1rem", cursor: "pointer", background: "white" }}
            >
              <option value="Hiburan">Hiburan</option>
              <option value="Tagihan">Tagihan</option>
              <option value="Makanan">Makanan</option>
              <option value="Edukasi">Edukasi</option>
            </select>
            <button type="submit" style={{ 
              padding: "12px 30px", 
              background: isEditing ? "#f59e0b" : "#111827", 
              color: "white", 
              border: "none", 
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "1rem",
              flex: "0 0 auto"
            }}>
              {isEditing ? "Update" : "Simpan"}
            </button>
          </form>
        </div>

        {/* FILTER BUTTONS */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "25px", flexWrap: "wrap" }}>
          {["Semua", "Hiburan", "Tagihan", "Makanan", "Edukasi"].map((cat) => (
            <button 
              key={cat}
              onClick={() => setFilterType(cat)}
              style={{
                padding: "10px 24px",
                borderRadius: "30px",
                border: filterType === cat ? "none" : "1px solid #e5e7eb",
                cursor: "pointer",
                fontSize: "0.95rem",
                background: filterType === cat ? "#111827" : "white",
                color: filterType === cat ? "white" : "#374151",
                fontWeight: "600",
                transition: "0.2s"
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* LIST DATA */}
        <div style={{ background: "white", borderRadius: "12px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", overflow: "hidden" }}>
          {displayedSubs.length > 0 ? displayedSubs.map((item, index) => (
            <div key={item.id} style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center", 
              padding: "20px 25px",
              borderBottom: index === displayedSubs.length - 1 ? "none" : "1px solid #f3f4f6"
            }}>
              <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
                {/* Kategori Icon Placeholder */}
                <div style={{ 
                  width: "50px", height: "50px", background: "#f3f4f6", borderRadius: "12px", 
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem"
                }}>
                  {item.category === "Hiburan" ? "🎬" : item.category === "Tagihan" ? "⚡" : item.category === "Makanan" ? "🍔" : "🎓"}
                </div>
                <div>
                  <div style={{ fontWeight: "bold", fontSize: "1.1rem", marginBottom: "5px" }}>{item.name}</div>
                  <div style={{ fontSize: "0.95rem", color: "#6b7280" }}>Rp {item.price.toLocaleString('id-ID')} / bulan</div>
                </div>
              </div>
              
              <div style={{ gap: "10px", display: "flex" }}>
                <button onClick={() => handleEdit(item)} style={{ 
                  padding: "8px 16px", background: "white", border: "1px solid #e5e7eb", borderRadius: "6px", cursor: "pointer", fontWeight: "600", color: "#374151" 
                }}>Edit</button>
                <button onClick={() => handleDelete(item.id)} style={{ 
                  padding: "8px 16px", background: "#fee2e2", color: "#dc2626", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "600" 
                }}>Hapus</button>
              </div>
            </div>
          )) : (
            // EMPTY STATE
            <div style={{ padding: "60px 20px", textAlign: "center", color: "#9ca3af" }}>
              <div style={{ fontSize: "4rem", marginBottom: "20px" }}>📋</div>
              <p style={{ fontSize: "1.1rem", margin: 0 }}>Belum ada langganan di kategori ini</p>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default App