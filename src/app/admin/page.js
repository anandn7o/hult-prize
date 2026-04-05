 'use client'
import { useState } from 'react'

export default function AdminPage() {
  const [tab, setTab] = useState('events')
  const [loggedIn, setLoggedIn] = useState(false)
  const [creds, setCreds] = useState({ username: '', password: '' })
  const [loginErr, setLoginErr] = useState('')
  const [events, setEvents] = useState([])
  const [team, setTeam] = useState([])
  const [coreTeam, setCoreTeam] = useState([])
  const [blogs, setBlogs] = useState([])
  const [magazines, setMagazines] = useState([])
  const [onCampusRegs, setOnCampusRegs] = useState([])

  const [newCoreMember, setNewCoreMember] = useState({ name: '', role: '', bio: '', image: '', linkedin: '', twitter: '', email: '', order: 0 })
  const [editCoreId, setEditCoreId] = useState(null)
  const [editCoreMember, setEditCoreMember] = useState({ name: '', role: '', bio: '', image: '', linkedin: '', twitter: '', email: '', order: 0 })

  const [newMember, setNewMember] = useState({ name: '', role: '', bio: '', image: '', linkedin: '', twitter: '', email: '', wing: 'general', hidePhoto: false })
  const [editTeamId, setEditTeamId] = useState(null)
  const [editTeamMember, setEditTeamMember] = useState({ name: '', role: '', bio: '', image: '', linkedin: '', twitter: '', email: '', wing: 'general', hidePhoto: false })

  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState(null)

  const [newEvent, setNewEvent] = useState({ title: '', description: '', date: '', location: '', type: 'Workshop', isUpcoming: true, emoji: '', coverPhoto: '' })
const [newBlog, setNewBlog] = useState({ title: '', excerpt: '', content: '', author: '', tags: '', published: true, pdfFile: '', coverPhoto: '' })

  // Magazine state
  const [newMagazine, setNewMagazine] = useState({ title: '', desc: '', date: '', slug: '', pdfFile: '', coverPhoto: '' })
  const [editMagazineId, setEditMagazineId] = useState(null)
  const [editMagazine, setEditMagazine] = useState({ title: '', desc: '', date: '', slug: '', pdfFile: '', coverPhoto: '' })


  async function login(e) {
    e.preventDefault()
    const res = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(creds) })
    if (res.ok) { setLoggedIn(true); loadData() }
    else setLoginErr('Invalid credentials. Check your .env.local file.')
  }

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    setLoggedIn(false)
  }

  async function loadData() {
    try {
  const [evRes, tmRes, coreRes, blRes, magRes, regRes] = await Promise.all([
    fetch('/api/events'), 
    fetch('/api/team'), 
    fetch('/api/team/core'), 
    fetch('/api/blogs'), 
    fetch('/api/magazines'),
    fetch('/api/on-campus')
  ])
      if (evRes.ok) setEvents(await evRes.json())
      if (tmRes.ok) setTeam(await tmRes.json())
      if (coreRes.ok) setCoreTeam(await coreRes.json())
      if (blRes.ok) setBlogs(await blRes.json())
      if (magRes.ok) setMagazines(await magRes.json())
      if (regRes.ok) setOnCampusRegs(await regRes.json())

    } catch { showMsg('Failed to load — is MongoDB running?', true) }
  }

  function showMsg(text, isError = false) {
    setMsg({ text, isError })
    setTimeout(() => setMsg(null), 3500)
  }

  async function addEvent(e) {
    e.preventDefault(); setSaving(true)
    const res = await fetch('/api/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newEvent) })
    if (res.ok) { await loadData(); showMsg('✓ Event added!'); setNewEvent({ title: '', description: '', date: '', location: '', type: 'Workshop', isUpcoming: true, emoji: '', coverPhoto: '' }) }
    else showMsg('Failed to add event', true)
    setSaving(false)
  }

  async function clearAllEvents() {
    if (!confirm(`Delete ALL ${events.length} events?`)) return
    await Promise.all(events.map(ev => fetch(`/api/events/${ev._id}`, { method: 'DELETE' })))
    await loadData()
    showMsg(`Cleared ${events.length} events.`)
  }

  async function deleteEvent(id) {
    if (!confirm('Delete this event?')) return
    await fetch(`/api/events/${id}`, { method: 'DELETE' }); await loadData(); showMsg('Event deleted.')
  }

  async function addCoreMember(e) {
    e.preventDefault(); setSaving(true)
    const res = await fetch('/api/team/core', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newCoreMember) })
    if (res.ok) { 
      await loadData(); 
      showMsg('✓ Core member added!'); 
      setNewCoreMember({ name: '', role: '', bio: '', image: '', linkedin: '', twitter: '', email: '', order: 0 });
      setEditCoreId(null);
    }
    else showMsg('Failed to add core member', true)
    setSaving(false)
  }

  async function updateCoreMember(id) {
    setSaving(true)
    const res = await fetch(`/api/team/core/${id}`, { 
      method: 'PUT', 
      headers: { 'Content-Type': 'application/json' }, 
      body: JSON.stringify(editCoreMember) 
    })
    if (res.ok) { 
      await loadData(); 
      showMsg('✓ Core member updated!'); 
      setEditCoreId(null);
      setEditCoreMember({ name: '', role: '', bio: '', image: '', linkedin: '', twitter: '', email: '', order: 0 });
    }
    else showMsg('Failed to update core member', true)
    setSaving(false)
  }

  function startEditCore(member) {
    setEditCoreId(member._id)
    setEditCoreMember({ ...member })
  }

  async function addMember(e) {
    e.preventDefault(); setSaving(true)
    const res = await fetch('/api/team', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newMember) })
    if (res.ok) { 
      await loadData(); 
      showMsg('✓ Member added!'); 
setNewMember({ name: '', role: '', bio: '', image: '', linkedin: '', twitter: '', email: '', wing: 'general', hidePhoto: false });
      setEditTeamId(null);
    }
    else showMsg('Failed to add member', true)
    setSaving(false)
  }

  async function updateTeamMember(id) {
    setSaving(true)
    const res = await fetch(`/api/team/${id}`, { 
      method: 'PUT', 
      headers: { 'Content-Type': 'application/json' }, 
      body: JSON.stringify(editTeamMember) 
    })
    if (res.ok) { 
      await loadData(); 
      showMsg('✓ Team member updated!'); 
      setEditTeamId(null);
setEditTeamMember({ name: '', role: '', bio: '', image: '', linkedin: '', twitter: '', email: '', wing: 'general', hidePhoto: false });
    }
    else showMsg('Failed to update team member', true)
    setSaving(false)
  }

  function startEditTeam(member) {
    setEditTeamId(member._id)
    setEditTeamMember({ ...member })
  }


  async function clearAllCore() {
    if (!confirm(`Delete ALL ${coreTeam.length} core team members?`)) return
    await Promise.all(coreTeam.map(m => fetch(`/api/team/core?id=${m._id}`, { method: 'DELETE' })))
    await loadData()
    showMsg(`Cleared ${coreTeam.length} core team members.`)
  }

  async function deleteCoreMember(id) {
    if (!confirm('Remove this core member?')) return
    await fetch(`/api/team/core?id=${id}`, { method: 'DELETE' }); await loadData(); showMsg('Core member removed.')
  }

  async function clearAllTeam() {
    if (!confirm(`Delete ALL ${team.length} team members?`)) return
    await Promise.all(team.map(m => fetch(`/api/team/${m._id}`, { method: 'DELETE' })))
    await loadData()
    showMsg(`Cleared ${team.length} team members.`)
  }

  async function deleteMember(id) {
    if (!confirm('Remove this member?')) return
    await fetch(`/api/team/${id}`, { method: 'DELETE' }); await loadData(); showMsg('Member removed.')
  }


  async function addMagazine(e) {
    e.preventDefault(); setSaving(true)
    const payload = { ...newMagazine }
    const res = await fetch('/api/magazines', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
    if (res.ok) { await loadData(); showMsg('✓ Magazine issue added!'); setNewMagazine({ title: '', desc: '', date: '', slug: '', pdfFile: '', coverPhoto: '' }); setEditMagazineId(null); }
    else showMsg('Failed to add magazine', true)
    setSaving(false)
  }

  async function updateMagazine(id) {
    setSaving(true)
    const payload = { ...editMagazine }
    const res = await fetch(`/api/magazines/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
    if (res.ok) { await loadData(); showMsg('✓ Magazine updated!'); setEditMagazineId(null); setEditMagazine({}); }
    else showMsg('Failed to update magazine', true)
    setSaving(false)
  }

  async function clearAllMagazines() {
    if (!confirm(`Delete ALL ${magazines.length} magazines?`)) return
    await Promise.all(magazines.map(m => fetch(`/api/magazines/${m._id}`, { method: 'DELETE' })))
    await loadData()
    showMsg(`Cleared ${magazines.length} magazines.`)
  }

  async function deleteMagazine(id) {
    if (!confirm('Delete this magazine issue?')) return
    await fetch(`/api/magazines/${id}`, { method: 'DELETE' }); await loadData(); showMsg('Magazine deleted.')
  }

  function startEditMagazine(magazine) {
    setEditMagazineId(magazine._id)
    setEditMagazine({ ...magazine })
  }

  function handleCoverUpload(type) {
    return (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = ev => {
          if (type === 'newMagazine') setNewMagazine(m => ({ ...m, coverPhoto: ev.target.result }));
          else setEditMagazine(m => ({ ...m, coverPhoto: ev.target.result }));
        }
        reader.readAsDataURL(file);
      }
    }
  }

  function handlePdfUpload(type) {
    return (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = ev => {
          if (type === 'newMagazine') setNewMagazine(m => ({ ...m, pdfFile: ev.target.result }));
          else setEditMagazine(m => ({ ...m, pdfFile: ev.target.result }));
        }
        reader.readAsDataURL(file);
      }
    }
  }

  async function addBlog(e) {
    e.preventDefault(); setSaving(true)
    const payload = { ...newBlog, tags: newBlog.tags.split(',').map(t => t.trim()).filter(Boolean) }
    const res = await fetch('/api/blogs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
    if (res.ok) { await loadData(); showMsg('✓ Post published!'); setNewBlog({ title: '', excerpt: '', content: '', author: '', tags: '', published: true, pdfFile: '', coverPhoto: '' }) }
    else showMsg('Failed to publish post', true)
    setSaving(false)
  }

  async function deleteBlog(id) {
    if (!confirm('Delete this post?')) return
    await fetch(`/api/blogs/${id}`, { method: 'DELETE' }); await loadData(); showMsg('Post deleted.')
  }

  if (!loggedIn) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: '#080808' }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div style={{ fontFamily: 'var(--font-playfair,serif)', fontSize: '2rem', fontWeight: 900, marginBottom: '0.4rem' }}>
          HULT<span style={{ color: 'var(--pink)' }}>.</span>ADMIN
        </div>
        <p style={{ color: '#555', fontSize: '0.85rem', marginBottom: '2.5rem' }}>
          Sign in with credentials from <code style={{ color: '#888', background: '#1a1a1a', padding: '0.1rem 0.4rem', borderRadius: '3px' }}>.env.local</code>
        </p>
        <form onSubmit={login} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div><label>Username</label><input autoComplete="username" placeholder="admin" value={creds.username} onChange={e => setCreds(c => ({ ...c, username: e.target.value })) } /></div>
          <div><label>Password</label><input type="password" placeholder="••••••••" value={creds.password} onChange={e => setCreds(c => ({ ...c, password: e.target.value })) } /></div>
          {loginErr && <p style={{ color: 'var(--pink)', fontSize: '0.85rem', margin: 0 }}>{loginErr}</p>}
          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem' }}>Sign In →</button>
        </form>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', padding: '2rem 3rem 5rem', background: '#080808' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '4rem', paddingBottom: '1.5rem', borderBottom: '1px solid #1a1a1a', marginBottom: '2rem' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-playfair,serif)', fontSize: '1.6rem', fontWeight: 900 }}>HULT<span style={{ color: 'var(--pink)' }}>.</span>ADMIN</div>
          <p style={{ color: '#555', fontSize: '0.75rem', marginTop: '0.2rem' }}>Content Management Dashboard</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <a href="/" target="_blank" style={{ color: '#888', fontSize: '0.8rem', textDecoration: 'none' }}>View Site ↗</a>
          <button onClick={logout} className="btn-outline" style={{ padding: '0.5rem 1.2rem', fontSize: '0.78rem' }}>Log Out</button>
        </div>
      </div>

      {/* Toast */}
      {msg && (
        <div style={{
          background: msg.isError ? 'rgba(255,45,120,0.1)' : 'rgba(0,200,100,0.08)',
          border: `1px solid ${msg.isError ? 'rgba(255,45,120,0.3)' : 'rgba(0,200,100,0.25)'}`,
          borderRadius: '3px', padding: '0.8rem 1.2rem',
          color: msg.isError ? 'var(--pink)' : '#0c6',
          fontSize: '0.88rem', marginBottom: '1.5rem',
        }}>{msg.text}</div>
      )}

      {/* Stats */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
        {[['📅', events.length, 'Events'], ['👥', team.length, 'Members'], ['📝', blogs.length, 'Blog Posts']].map(([icon, count, label]) => (
          <div key={label} style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: '4px', padding: '1.2rem 1.8rem', flex: 1, minWidth: 130 }}>
            <div style={{ fontSize: '1.4rem', marginBottom: '0.3rem' }}>{icon}</div>
            <div style={{ fontFamily: 'var(--font-playfair,serif)', fontSize: '2rem', fontWeight: 900, color: 'var(--pink)', lineHeight: 1 }}>{count}</div>
            <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#555', marginTop: '0.2rem' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2.5rem' }}>
{['events', 'team', 'core', 'blog', 'oncampus', 'magazine'].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: '0.65rem 1.6rem', borderRadius: '3px', border: 'none', cursor: 'pointer',
            fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
            background: tab === t ? 'var(--pink)' : '#1a1a1a', color: tab === t ? '#fff' : '#888', transition: 'all 0.2s',
          }}>
            {t === 'oncampus' ? 'On-Campus' : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* EVENTS */}
      {tab === 'events' && (
        <TwoCol
          form={
            <form onSubmit={addEvent} style={formStyle}>
              <F label="Title"><input required placeholder="e.g. Impact Hackathon 2025" value={newEvent.title} onChange={e => setNewEvent(n => ({ ...n, title: e.target.value })) } /></F>
              <F label="Description"><textarea rows={3} placeholder="Short description" value={newEvent.description} onChange={e => setNewEvent(n => ({ ...n, description: e.target.value })) } /></F>
              <Grid2>
                <F label="Date">
                  <select value={newEvent.date ? newEvent.date.slice(0,4) : ''} onChange={e => setNewEvent(n => ({ ...n, date: e.target.value + '-01-01' }))} style={{ minWidth: '120px' }}>
                    <option value="">Select Year</option>
                    {[...Array(7).keys()].map(i => {
                      const year = (2020 + i).toString()
                      return <option key={year} value={year}>{year}</option>
                    })}
                    <option value="2027">2027+</option>
                  </select>
                  <input type="date" value={newEvent.date} onChange={e => setNewEvent(n => ({ ...n, date: e.target.value })) } style={{ marginLeft: '0.5rem' }} />
                </F>
                <F label="Type"><select value={newEvent.type} onChange={e => setNewEvent(n => ({ ...n, type: e.target.value }))}>{['Workshop','Hackathon','Talk','Competition','Other'].map(t=><option key={t}>{t}</option>)}</select></F>
              </Grid2>
              <Grid2>
                <F label="Location"><input placeholder="Room / Venue" value={newEvent.location} onChange={e => setNewEvent(n => ({ ...n, location: e.target.value })) } /></F>
                <F label="Cover Photo">
                  <input type="file" accept="image/*" onChange={e => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = ev => {
                        setNewEvent(n => ({ ...n, coverPhoto: ev.target.result }));
                      };
                      reader.readAsDataURL(file);
                    }
                  }} />
                  <div style={{ fontSize: '0.75rem', color: '#888', marginTop: '0.3rem' }}>
                    {newEvent.coverPhoto ? '✅ Photo selected (' + (newEvent.coverPhoto.length / 1000).toFixed(0) + 'KB)' : 'No photo selected'}
                  </div>
                </F>
              </Grid2>
              <CheckLabel label="Mark as Upcoming" checked={newEvent.isUpcoming} onChange={e => setNewEvent(n => ({ ...n, isUpcoming: e.target.checked })) } />
              <button type="submit" className="btn-primary" disabled={saving} style={{ width: '100%' }}>{saving ? 'Saving...' : 'Add Event →'}</button>
            </form>
          }
          list={
            <>
<button onClick={clearAllEvents} style={{ background: 'var(--pink)', color: '#fff', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem', marginBottom: '1rem' }}>Clear All Events</button>
              {events.length === 0 ? <p style={emptyStyle}>No events yet.</p> : events.map(ev => (
                <ListItem key={ev._id} onDelete={() => deleteEvent(ev._id)}>
                  <p style={{ fontWeight: 600 }}>{ev.emoji} {ev.title}</p>
                  <p style={{ fontSize: '0.75rem', color: '#666', marginTop: '0.2rem' }}>{ev.type} · {ev.date ? new Date(ev.date).toLocaleDateString() : 'No date'} · {ev.isUpcoming ? <span style={{ color: '#0c6' }}>Upcoming</span> : <span style={{ color: '#555' }}>Past</span>}</p>
                </ListItem>
              ))}
            </>
          }
          formTitle="Add New Event" listTitle={`All Events (${events.length})`}
        />
      )}

      {/* TEAM */}
      {tab === 'team' && (
        <TwoCol
          form={
            <>
              {editTeamId ? (
                <form onSubmit={(e) => { e.preventDefault(); updateTeamMember(editTeamId); }} style={formStyle}>
                  <h3 style={{ color: 'var(--pink)', fontSize: '1rem', marginBottom: '1rem', letterSpacing: '0.1em' }}>Edit Team Member</h3>
                  <Grid2>
                    <F label="Name"><input required value={editTeamMember.name} onChange={e => setEditTeamMember(n => ({ ...n, name: e.target.value })) } /></F>
                    <F label="Role"><input required value={editTeamMember.role} onChange={e => setEditTeamMember(n => ({ ...n, role: e.target.value })) } /></F>
                    <F label="Wing">
                      <select required value={editTeamMember.wing || 'general'} onChange={e => setEditTeamMember(n => ({ ...n, wing: e.target.value, hidePhoto: n.hidePhoto || false })) }>
                        <option value="general">General</option>
                        <option value="technical">Technical</option>
                        <option value="marketing">Marketing</option>
                        <option value="sponsorship">Sponsorship</option>
                        <option value="events">Events</option>
                        <option value="outreach">Outreach</option>
                      </select>
                    </F>
                    <F label="Hide Photo">
                      <CheckLabel label="Hide photo on team page (name + wing only)" checked={editTeamMember.hidePhoto} onChange={e => setEditTeamMember(n => ({ ...n, hidePhoto: e.target.checked })) } />
                    </F>
                  </Grid2>
                  <F label="Bio"><textarea rows={3} value={editTeamMember.bio} onChange={e => setEditTeamMember(n => ({ ...n, bio: e.target.value })) } /></F>
                  <Grid2>
                    <F label="Photo"><input type="file" accept="image/*" onChange={e => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = ev => setEditTeamMember(n => ({ ...n, image: ev.target.result }));
    reader.readAsDataURL(file);
  }
}} /></F>
                    <F label="Email"><input type="email" value={editTeamMember.email} onChange={e => setEditTeamMember(n => ({ ...n, email: e.target.value })) } /></F>
                  </Grid2>
                  <Grid2>
                    <F label="LinkedIn"><input value={editTeamMember.linkedin} onChange={e => setEditTeamMember(n => ({ ...n, linkedin: e.target.value })) } /></F>
                    <F label="Twitter"><input value={editTeamMember.twitter} onChange={e => setEditTeamMember(n => ({ ...n, twitter: e.target.value })) } /></F>
                  </Grid2>
                  <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                    <button type="button" onClick={() => { setEditTeamId(null); setEditTeamMember({}); }} className="btn-outline" style={{ padding: '0.7rem 1.5rem' }}>Cancel</button>
                    <button type="submit" className="btn-primary" disabled={saving} style={{ padding: '0.7rem 1.5rem' }}>Update Team Member →</button>
                  </div>
                </form>
              ) : (
                <form onSubmit={addMember} style={formStyle}>
                  <h3 style={{ color: 'var(--pink)', fontSize: '1rem', marginBottom: '1rem', letterSpacing: '0.1em' }}>Team Members</h3>
                  <Grid2>
                    <F label="Name"><input required placeholder="John Doe" value={newMember.name} onChange={e => setNewMember(n => ({ ...n, name: e.target.value })) } /></F>
                    <F label="Role"><input required placeholder="Marketing Lead" value={newMember.role} onChange={e => setNewMember(n => ({ ...n, role: e.target.value })) } /></F>
                    <F label="Wing">
                      <select required value={newMember.wing} onChange={e => setNewMember(n => ({ ...n, wing: e.target.value, hidePhoto: n.hidePhoto || false })) }>
                        <option value="general">General</option>
                        <option value="technical">Technical</option>
                        <option value="marketing">Marketing</option>
                        <option value="sponsorship">Sponsorship</option>
                        <option value="events">Events</option>
                        <option value="outreach">Outreach</option>
                      </select>
                    </F>
                    <F label="Hide Photo"><CheckLabel label="Hide photo on team page (name + wing only)" checked={newMember.hidePhoto} onChange={e => setNewMember(n => ({ ...n, hidePhoto: e.target.checked })) } /></F>
                  </Grid2>
                  <F label="Bio"><textarea rows={3} placeholder="Short bio..." value={newMember.bio} onChange={e => setNewMember(n => ({ ...n, bio: e.target.value })) } /></F>
                  <Grid2>
                    <F label="Photo"><input type="file" accept="image/*" onChange={e => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = ev => setNewMember(n => ({ ...n, image: ev.target.result }));
        reader.readAsDataURL(file);
      }
}} /></F>
                    <F label="Email"><input type="email" placeholder="john@college.edu" value={newMember.email} onChange={e => setNewMember(n => ({ ...n, email: e.target.value })) } /></F>
                  </Grid2>
                  <Grid2>
                    <F label="LinkedIn"><input placeholder="linkedin.com/in/john" value={newMember.linkedin} onChange={e => setNewMember(n => ({ ...n, linkedin: e.target.value })) } /></F>
                    <F label="Twitter"><input placeholder="x.com/johndoe" value={newMember.twitter} onChange={e => setNewMember(n => ({ ...n, twitter: e.target.value })) } /></F>
                  </Grid2>
                  <button type="submit" className="btn-primary" disabled={saving} style={{ width: '100%' }}>Add Team Member →</button>
                </form>
              )}
            </>
          }
          list={
            <>
<button onClick={clearAllTeam} style={{ background: 'var(--pink)', color: '#fff', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem', marginBottom: '1rem' }}>Clear All Team</button>
              {team.length === 0 ? <p style={emptyStyle}>No team members yet.</p> : team.map(m => (
                <ListItem key={m._id} onDelete={() => deleteMember(m._id)}>
                  <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                    {m.image ? <img src={m.image} alt={m.name} style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} /> : <span style={{ fontSize: '1.5rem' }}>👥</span>}
{m.role} {m.wing && m.wing !== 'general' && <span style={{ color: '#666', fontWeight: 400 }}>({m.wing.charAt(0).toUpperCase() + m.wing.slice(1)})</span>}
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={() => startEditTeam(m)} style={{ background: 'var(--pink)', color: '#fff', border: 'none', padding: '0.3rem 0.8rem', borderRadius: '3px', fontSize: '0.75rem', cursor: 'pointer' }}>Edit</button>
                  </div>
                </ListItem>
              ))}
            </>
          }
          formTitle="Add Team Member" listTitle={`Team (${team.length})`}
        />
      )}

      {/* CORE TEAM */}
      {tab === 'core' && (
        <TwoCol
          form={
            <>
              {editCoreId ? (
                <form onSubmit={(e) => { e.preventDefault(); updateCoreMember(editCoreId); }} style={formStyle}>
                  <h3 style={{ color: 'var(--pink)', fontSize: '1rem', marginBottom: '1rem', letterSpacing: '0.1em' }}>Edit Core Member</h3>
                  <Grid2>
                    <F label="Full Name"><input required value={editCoreMember.name} onChange={e => setEditCoreMember(n => ({ ...n, name: e.target.value })) } /></F>
<F label="Role"><input required value={editCoreMember.role} onChange={e => setEditCoreMember(n => ({ ...n, role: e.target.value })) } /></F>
<F label="Order (1 = first, 2 = second...)"><input type="number" min="1" value={editCoreMember.order} onChange={e => setEditCoreMember(n => ({ ...n, order: parseInt(e.target.value) || 1 })) } /></F>
                  </Grid2>
                  <F label="Bio"><textarea rows={3} value={editCoreMember.bio} onChange={e => setEditCoreMember(n => ({ ...n, bio: e.target.value })) } /></F>
                  <Grid2>
                    <F label="Team Photo"><input type="file" accept="image/*" onChange={e => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = ev => setEditCoreMember(n => ({ ...n, image: ev.target.result }));
    reader.readAsDataURL(file);
  }
}} /></F>
                    <F label="Email"><input type="email" value={editCoreMember.email} onChange={e => setEditCoreMember(n => ({ ...n, email: e.target.value })) } /></F>
                  </Grid2>
                  <Grid2>
                    <F label="LinkedIn"><input value={editCoreMember.linkedin} onChange={e => setEditCoreMember(n => ({ ...n, linkedin: e.target.value })) } /></F>
                    <F label="Twitter"><input value={editCoreMember.twitter} onChange={e => setEditCoreMember(n => ({ ...n, twitter: e.target.value })) } /></F>
                  </Grid2>
                  <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                    <button type="button" onClick={() => { setEditCoreId(null); setEditCoreMember({}); }} className="btn-outline" style={{ padding: '0.7rem 1.5rem' }}>Cancel</button>
                    <button type="submit" className="btn-primary" disabled={saving} style={{ padding: '0.7rem 1.5rem' }}>Update Core Member →</button>
                  </div>
                </form>
              ) : (
                <form onSubmit={addCoreMember} style={formStyle}>
                  <h3 style={{ color: 'var(--pink)', fontSize: '1rem', marginBottom: '1rem', letterSpacing: '0.1em' }}>Core Leadership</h3>
                  <Grid2>
                    <F label="Full Name"><input required placeholder="Priya Sharma" value={newCoreMember.name} onChange={e => setNewCoreMember(n => ({ ...n, name: e.target.value })) } /></F>
<F label="Role"><input required placeholder="President" value={newCoreMember.role} onChange={e => setNewCoreMember(n => ({ ...n, role: e.target.value })) } /></F>
<F label="Order (1 = first, 2 = second...)"><input type="number" min="1" value={newCoreMember.order} onChange={e => setNewCoreMember(n => ({ ...n, order: parseInt(e.target.value) || 1 })) } /></F>
                  </Grid2>
                  <F label="Bio"><textarea rows={3} placeholder="Short bio..." value={newCoreMember.bio} onChange={e => setNewCoreMember(n => ({ ...n, bio: e.target.value })) } /></F>
                  <Grid2>
                    <F label="Team Photo"><input type="file" accept="image/*" onChange={e => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = ev => setNewCoreMember(n => ({ ...n, image: ev.target.result }));
        reader.readAsDataURL(file);
      }
    }} /></F>
                    <F label="Email"><input type="email" placeholder="president@college.edu" value={newCoreMember.email} onChange={e => setNewCoreMember(n => ({ ...n, email: e.target.value })) } /></F>
                  </Grid2>
                  <Grid2>
                    <F label="LinkedIn"><input placeholder="https://linkedin.com/in/..." value={newCoreMember.linkedin} onChange={e => setNewCoreMember(n => ({ ...n, linkedin: e.target.value })) } /></F>
                    <F label="Twitter"><input placeholder="https://x.com/..." value={newCoreMember.twitter} onChange={e => setNewCoreMember(n => ({ ...n, twitter: e.target.value })) } /></F>
                  </Grid2>
                  <button type="submit" className="btn-primary" disabled={saving} style={{ width: '100%' }}>Add Core Member →</button>
                </form>
              )}
            </>
          }
          list={
            <>
<button onClick={clearAllCore} style={{ background: 'var(--pink)', color: '#fff', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem', marginBottom: '1rem' }}>Clear All Core Team</button>
              {coreTeam.length === 0 ? <p style={emptyStyle}>No core team yet.</p> : coreTeam.map(m => (
                <ListItem key={m._id} onDelete={() => deleteCoreMember(m._id)}>
                  <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                    {m.image ? <img src={m.image} alt={m.name} style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} /> : <span style={{ fontSize: '1.5rem' }}>👤</span>}
                    <div><p style={{ fontWeight: 600 }}>{m.name}</p><p style={{ fontSize: '0.75rem', color: 'var(--pink)' }}>{m.role}</p></div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={() => startEditCore(m)} style={{ background: 'var(--pink)', color: '#fff', border: 'none', padding: '0.3rem 0.8rem', borderRadius: '3px', fontSize: '0.75rem', cursor: 'pointer' }}>Edit</button>
                  </div>
                </ListItem>
              ))}

            </>
          }
          formTitle="Add Core Member" listTitle={`Core Team (${coreTeam.length})`}
        />
      )}


      {/* ON-CAMPUS REGISTRATIONS */}
      {tab === 'oncampus' && (
        <TwoCol
          form={<div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
            <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>📋 On-Campus Applications</p>
            <p>Registrations saved automatically. View/download/export below.</p>
          </div>}
          list={
            <>
              {onCampusRegs.length === 0 ? <p style={emptyStyle}>No registrations yet.</p> : onCampusRegs.map(reg => (
                <ListItem key={reg._id}>
                  <div>
                    <p style={{ fontWeight: 600, marginBottom: '0.3rem' }}>{reg.teamName}</p>
                    <div style={{ fontSize: '0.8rem', color: '#666' }}>
                      <div>Lead: {reg.leadEmail}</div>
                      <div>{reg.member1?.name} +{reg.member2?.name ? ` ${reg.member2.name}` : ''} {reg.member3?.name ? `+ ${reg.member3.name}` : ''}</div>
                      <div>{new Date(reg.createdAt).toLocaleDateString()} ({Math.round((new Date() - new Date(reg.createdAt)) / (1000*60*60*24))} days ago)</div>
                    </div>
                  </div>
                </ListItem>
              ))}
            </>
          }
          formTitle="" listTitle={`On-Campus Registrations (${onCampusRegs.length})`}
        />
      )}

      {/* MAGAZINE */}
      {tab === 'magazine' && (
        <TwoCol
          form={
            <>
              {editMagazineId ? (
                <form onSubmit={(e) => { e.preventDefault(); updateMagazine(editMagazineId); }} style={formStyle}>
                  <h3 style={{ color: 'var(--pink)', fontSize: '1rem', marginBottom: '1rem', letterSpacing: '0.1em' }}>Edit Magazine Issue</h3>
                  <F label="Title"><input required value={editMagazine.title} onChange={e => setEditMagazine(m => ({ ...m, title: e.target.value })) } /></F>
                  <F label="Description"><textarea rows={3} value={editMagazine.desc} onChange={e => setEditMagazine(m => ({ ...m, desc: e.target.value })) } /></F>
                  <Grid2>
                    <F label="Date"><input type="text" placeholder="Spring 2025" value={editMagazine.date} onChange={e => setEditMagazine(m => ({ ...m, date: e.target.value })) } /></F>
                    <F label="Slug"><input required value={editMagazine.slug} onChange={e => setEditMagazine(m => ({ ...m, slug: e.target.value })) } /></F>
                  </Grid2>
                  <Grid2>
                    <F label="Cover Photo"><input type="file" accept="image/*" onChange={handleCoverUpload('editMagazine')} /></F>
                    <F label="PDF File"><input type="file" accept=".pdf" onChange={handlePdfUpload('editMagazine')} /></F>
                  </Grid2>
                  <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                    <button type="button" onClick={() => { setEditMagazineId(null); setEditMagazine({}); }} className="btn-outline" style={{ padding: '0.7rem 1.5rem' }}>Cancel</button>
                    <button type="submit" className="btn-primary" disabled={saving} style={{ padding: '0.7rem 1.5rem' }}>Update Issue →</button>
                  </div>
                </form>
              ) : (
                <form onSubmit={addMagazine} style={formStyle}>
                  <h3 style={{ color: 'var(--pink)', fontSize: '1rem', marginBottom: '1rem', letterSpacing: '0.1em' }}>Add Magazine Issue</h3>
                  <F label="Title"><input required placeholder="Issue #1 - Launchpad" onChange={e => setNewMagazine(m => ({ ...m, title: e.target.value })) } /></F>
                  <F label="Description"><textarea rows={3} placeholder="Brief description" onChange={e => setNewMagazine(m => ({ ...m, desc: e.target.value })) } /></F>
                  <Grid2>
                    <F label="Date"><input type="text" placeholder="Spring 2025" onChange={e => setNewMagazine(m => ({ ...m, date: e.target.value })) } /></F>
                    <F label="Slug"><input required placeholder="issue-1-launchpad" onChange={e => setNewMagazine(m => ({ ...m, slug: e.target.value })) } /></F>
                  </Grid2>
                  <Grid2>
                    <F label="Cover Photo"><input type="file" accept="image/*" onChange={handleCoverUpload('newMagazine')} /></F>
                    <F label="PDF File"><input type="file" accept=".pdf" onChange={handlePdfUpload('newMagazine')} /></F>
                  </Grid2>
                  <button type="submit" className="btn-primary" disabled={saving} style={{ width: '100%' }}>Add Issue →</button>
                </form>
              )}
            </>
          }
          list={
            <>
<button onClick={clearAllMagazines} style={{ background: 'var(--pink)', color: '#fff', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem', marginBottom: '1rem' }}>Clear All Magazines</button>
              {magazines.length === 0 ? <p style={emptyStyle}>No magazines yet.</p> : magazines.map(m => (
                <ListItem key={m._id} onDelete={() => deleteMagazine(m._id)}>
                  <div>
                    <p style={{ fontWeight: 600 }}>📖 {m.title}</p>
                    <p style={{ fontSize: '0.75rem', color: '#666' }}>{m.date} · {m.pdfFile ? 'Has PDF' : 'No PDF'}</p>
                  </div>
                  <button onClick={() => startEditMagazine(m)} style={{ background: 'var(--pink)', color: '#fff', border: 'none', padding: '0.3rem 0.8rem', borderRadius: '3px', fontSize: '0.75rem' }}>Edit</button>
                </ListItem>
              ))}
            </>
          }
          formTitle="Add Magazine Issue" listTitle={`Magazines (${magazines.length})`}
        />
      )}

      {/* BLOG - WITH IMAGE UPLOAD */}
      {tab === 'blog' && (
        <TwoCol
          form={
            <form onSubmit={addBlog} style={formStyle}>
              <F label="Post Title"><input required placeholder="e.g. How We Made it to the Finals" value={newBlog.title} onChange={e => setNewBlog(n => ({ ...n, title: e.target.value })) } /></F>
              <F label="Excerpt (shown on listing)"><textarea rows={2} placeholder="Short preview text..." value={newBlog.excerpt} onChange={e => setNewBlog(n => ({ ...n, excerpt: e.target.value })) } /></F>
              <F label="Content (HTML supported)">
                <textarea rows={10} placeholder="<p>Your content here...</p><h2>Section</h2><p>More...</p>" value={newBlog.content} onChange={e => setNewBlog(n => ({ ...n, content: e.target.value })) } style={{ fontFamily: 'monospace', fontSize: '0.8rem' }} />
              </F>
              <Grid2>
                <F label="Author Name"><input placeholder="Your name" value={newBlog.author} onChange={e => setNewBlog(n => ({ ...n, author: e.target.value })) } /></F>
                <F label="Tags (comma-separated)"><input placeholder="Impact, Journey" value={newBlog.tags} onChange={e => setNewBlog(n => ({ ...n, tags: e.target.value })) } /></F>
              </Grid2>
              <Grid2>
                <F label="Cover Photo"><input type="file" accept="image/*" onChange={e => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = ev => setNewBlog(n => ({ ...n, coverPhoto: ev.target.result }));
    reader.readAsDataURL(file);
  }
}} /></F>
                <F label="PDF File (optional)"><input type="file" accept=".pdf" onChange={e => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = ev => setNewBlog(n => ({ ...n, pdfFile: ev.target.result }));
    reader.readAsDataURL(file);
  }
}} /></F>
              </Grid2>
              <CheckLabel label="Publish immediately" checked={newBlog.published} onChange={v => setNewBlog(n => ({ ...n, published: v })) } />
              <button type="submit" className="btn-primary" disabled={saving} style={{ width: '100%' }}>{saving ? 'Publishing...' : 'Publish Post →'}</button>
            </form>
          }
          list={
            <>
              {blogs.length === 0 ? <p style={emptyStyle}>No posts yet.</p> : blogs.map(b => (
                <ListItem key={b._id} onDelete={() => deleteBlog(b._id)}>
                  <p style={{ fontWeight: 600 }}>📝 {b.title}</p>
                  <p style={{ fontSize: '0.75rem', color: '#666', marginTop: '0.2rem' }}>By {b.author || '—'} · {b.published ? <span style={{ color: '#0c6' }}>Published</span> : <span style={{ color: '#888' }}>Draft</span>}</p>
                </ListItem>
              ))}
            </>
          }
          formTitle="Write New Post" listTitle={`Blog Posts (${blogs.length})`}
        />
      )}
    </div>
  )
}

// ── Tiny sub-components ──
function TwoCol({ form, list, formTitle, listTitle }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '3rem', alignItems: 'start' }}>
      <div><h2 style={headStyle}>{formTitle}</h2>{form}</div>
      <div><h2 style={headStyle}>{listTitle}</h2>{list}</div>
    </div>
  )
}
function F({ label, children }) { return <div><label>{label}</label>{children}</div> }
function Grid2({ children }) { return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>{children}</div> }
function CheckLabel({ label, checked, onChange }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer', color: '#ccc', fontSize: '0.88rem', fontWeight: 400, textTransform: 'none', letterSpacing: 'normal' }}>
      <input type="checkbox" checked={checked} onChange={onChange} style={{ width: '16px', height: '16px', accentColor: 'var(--pink)', cursor: 'pointer' }} />
      <span>{label}</span>
    </label>
  )
}
function ListItem({ children, onDelete }) {
  return (
    <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: '4px', padding: '1rem 1.2rem', marginBottom: '0.7rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
      <div>{children}</div>
      <button onClick={onDelete} style={{ background: 'none', border: 'none', color: '#444', cursor: 'pointer', fontSize: '1rem', padding: '0.2rem 0.5rem', flexShrink: 0 }}>✕</button>
    </div>
  )
}

const formStyle = { display: 'flex', flexDirection: 'column', gap: '1rem' }
const headStyle = { fontFamily: 'var(--font-playfair,serif)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1.5rem' }
const emptyStyle = { color: '#444', fontSize: '0.88rem', fontStyle: 'italic' }

