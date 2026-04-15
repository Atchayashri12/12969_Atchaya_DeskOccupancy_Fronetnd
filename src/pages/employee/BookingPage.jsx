import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import EmployeeSidebar from '../../components/employee/EmployeeSidebar'
import Navbar from '../../components/shared/Navbar'
import { getAllDesks } from '../../services/deskService'
import { createBooking, getBookedSlots } from '../../services/bookingService'
import toast from 'react-hot-toast'
import { FiArrowLeft, FiCalendar, FiClock, FiMapPin, FiAlertCircle } from 'react-icons/fi'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { addHours, addDays } from 'date-fns'
 
export default function BookingPage() {
  const { deskId } = useParams()
  const navigate = useNavigate()
 
  const [desk, setDesk] = useState(null)
  const [date, setDate] = useState(null)
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [timeError, setTimeError] = useState('')
  const [dateError, setDateError] = useState('')
  const [loading, setLoading] = useState(false)
  const [bookedSlots, setBookedSlots] = useState([])
  const [slotsLoading, setSlotsLoading] = useState(false)
 
  useEffect(() => {
    if (!deskId) {
      toast.error('Invalid desk selection')
      navigate('/employee/layout')
      return
    }
    getAllDesks()
      .then(desks => {
        const found = desks.find(d => d.deskId === deskId)
        if (!found || found.status !== 'AVAILABLE') {
          toast.error('Desk not available')
          navigate('/employee/layout')
        } else {
          setDesk(found)
        }
      })
      .catch(() => {
        toast.error('Failed to load desk info')
        navigate('/employee/layout')
      })
  }, [deskId, navigate])
 
  // Fetch booked slots whenever desk + date both selected
  useEffect(() => {
    if (!deskId || !date) {
      setBookedSlots([])
      return
    }
    const dateStr = date.toISOString().split('T')[0]
    setSlotsLoading(true)
    getBookedSlots(deskId, dateStr)
      .then(slots => setBookedSlots(slots))
      .catch(() => setBookedSlots([]))
      .finally(() => setSlotsLoading(false))
  }, [deskId, date])
 
  const validateDate = (selectedDate) => {
    if (!selectedDate) return 'Date is required'
    const minDate = addHours(new Date(), 24)
    if (selectedDate < minDate) return 'Booking must be at least 24 hours in advance'
    return null
  }
 
  const validateTimes = () => {
    if (!startTime) return 'Start time is required'
    if (!endTime) return 'End time is required'
    if (endTime <= startTime) return 'End time must be after start time'
    return null
  }
 
  const handleSubmit = async () => {
    if (!deskId) { toast.error('Invalid desk'); return }
    if (!date) { toast.error('Please select a booking date'); return }
 
    const dErr = validateDate(date)
    if (dErr) { setDateError(dErr); return }
 
    const tErr = validateTimes()
    if (tErr) { setTimeError(tErr); return }
 
    setLoading(true)
    try {
      await createBooking({
        deskId,
        bookingDate: date.toISOString().split('T')[0],
        startTime,   // "HH:mm" — Jackson deserialises to LocalTime
        endTime
      })
      toast.success('Booking request submitted!')
      navigate('/employee/booking-status')
    } catch (e) {
      toast.error(e.response?.data?.message || 'Booking failed')
    } finally {
      setLoading(false)
    }
  }
 
  if (!desk) return null
 
  return (
    <div className="app-layout">
      <EmployeeSidebar />
      <div className="main-content">
        <Navbar title="Book a Desk" />
 
        <button
          className="btn-outline-custom"
          style={{ marginBottom: 20, padding: '8px 16px', fontSize: 13 }}
          onClick={() => navigate('/employee/layout')}
        >
          <FiArrowLeft style={{ marginRight: 6 }} /> Back to Layout
        </button>
 
        <div style={{ maxWidth: 520 }}>
          <div className="page-title">Confirm Booking</div>
          <div className="page-subtitle">Review desk details and select your date &amp; time</div>
 
          {/* Desk Info Card */}
          <div className="card-glass" style={{ marginBottom: 20 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <div className="form-label-custom">Desk ID</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800 }}>
                  {desk.deskId}
                </div>
              </div>
              <div>
                <div className="form-label-custom">Zone</div>
                <div style={{ fontWeight: 600 }}>{desk.zone}</div>
              </div>
              <div>
                <div className="form-label-custom">Floor</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <FiMapPin /> {desk.floor}
                </div>
              </div>
              <div>
                <div className="form-label-custom">Status</div>
                <span className="badge-status available">AVAILABLE</span>
              </div>
            </div>
          </div>
 
          {/* Date Picker */}
          <div className="card-glass" style={{ marginBottom: 20 }}>
            <label className="form-label-custom">
              <FiCalendar style={{ marginRight: 6 }} />
              Booking Date *
            </label>
            <DatePicker
              selected={date}
              onChange={d => { setDate(d); setDateError(''); setBookedSlots([]) }}
              minDate={addHours(new Date(), 24)}
              maxDate={addDays(new Date(), 30)}
              placeholderText="Select a date (min 24hrs from now)"
              dateFormat="dd MMM yyyy"
              className="form-control-custom"
              wrapperClassName="w-100"
            />
            {dateError && (
              <div style={{ color: 'var(--red)', fontSize: 12, marginTop: 8 }}>{dateError}</div>
            )}
            <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text-muted)' }}>
              Bookings must be at least 24 hours in advance. Admin has 12 hours to approve.
            </div>
          </div>
 
          {/* Booked Slots Info */}
          {date && (
            <div className="card-glass" style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <FiAlertCircle style={{ color: 'var(--purple)' }} />
                <span className="form-label-custom" style={{ marginBottom: 0 }}>
                  Already Booked Slots on This Date
                </span>
              </div>
              {slotsLoading ? (
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Loading availability...</div>
              ) : bookedSlots.length === 0 ? (
                <div style={{ fontSize: 13, color: 'var(--green)' }}>✓ No bookings yet — all slots available!</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {bookedSlots.map((slot, i) => (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      background: 'var(--bg-surface)', borderRadius: 8, padding: '6px 12px', fontSize: 13
                    }}>
                      <FiClock style={{ color: 'var(--text-muted)' }} />
                      <span style={{ fontWeight: 600 }}>{slot.startTime} – {slot.endTime}</span>
                      <span style={{ marginLeft: 'auto' }}>
                        <span className={`badge-status ${slot.status.toLowerCase()}`}>{slot.status}</span>
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
 
          {/* Time Slot Pickers */}
          <div className="card-glass" style={{ marginBottom: 24 }}>
            <label className="form-label-custom">
              <FiClock style={{ marginRight: 6 }} />
              Time Slot *
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>From (Start Time)</div>
                <input
                  type="time"
                  className="form-control-custom"
                  value={startTime}
                  onChange={e => { setStartTime(e.target.value); setTimeError('') }}
                />
              </div>
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>To (End Time)</div>
                <input
                  type="time"
                  className="form-control-custom"
                  value={endTime}
                  onChange={e => { setEndTime(e.target.value); setTimeError('') }}
                />
              </div>
            </div>
            {timeError && (
              <div style={{ color: 'var(--red)', fontSize: 12, marginTop: 8 }}>{timeError}</div>
            )}
            <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text-muted)' }}>
              Select a start and end time. Slots cannot overlap with existing bookings.
            </div>
          </div>
 
          <button
            className="btn-primary-custom"
            style={{ width: '100%', justifyContent: 'center', padding: 14 }}
            onClick={handleSubmit}
            disabled={loading || !date || !startTime || !endTime}
          >
            {loading ? 'Submitting...' : 'Submit Booking Request'}
          </button>
        </div>
      </div>
    </div>
  )
}
 