'use client';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Clock, CalendarCheck } from 'lucide-react';

const MONTHS = ['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'];
const DAYS = ['Lun','Mar','Mer','Gio','Ven','Sab','Dom'];
const SLOTS = ['08:30','09:00','09:30','10:00','10:30','11:00','14:00','14:30','15:00','15:30','16:00','16:30','17:00'];

export default function BookingModal({ open, onClose }) {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [step, setStep] = useState(1); // 1=calendar, 2=slots, 3=confirm

  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    let startDay = firstDay.getDay() - 1;
    if (startDay < 0) startDay = 6;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < startDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return cells;
  }, [month, year]);

  const isDisabled = (day) => {
    if (!day) return true;
    const d = new Date(year, month, day);
    const dow = d.getDay();
    if (dow === 0) return true; // domenica
    if (d < new Date(today.getFullYear(), today.getMonth(), today.getDate())) return true;
    return false;
  };

  const isSaturday = (day) => {
    if (!day) return false;
    return new Date(year, month, day).getDay() === 6;
  };

  // Randomize a few slots as "taken"
  const takenSlots = useMemo(() => {
    if (!selectedDay) return [];
    const seed = selectedDay * 7 + month * 31;
    return SLOTS.filter((_, i) => (seed + i * 13) % 5 === 0);
  }, [selectedDay, month]);

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(year - 1); }
    else setMonth(month - 1);
  };
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(year + 1); }
    else setMonth(month + 1);
  };

  const handleDayClick = (day) => {
    if (isDisabled(day)) return;
    setSelectedDay(day);
    setSelectedSlot(null);
    setStep(2);
  };

  const handleSlotClick = (slot) => {
    if (takenSlots.includes(slot)) return;
    // Filter Saturday afternoon slots
    if (isSaturday(selectedDay) && parseInt(slot.split(':')[0]) >= 13) return;
    setSelectedSlot(slot);
  };

  const handleConfirm = () => {
    setStep(3);
  };

  const handleReset = () => {
    setStep(1);
    setSelectedDay(null);
    setSelectedSlot(null);
    onClose();
  };

  const saturdayAfternoon = (slot) => {
    if (!selectedDay || !isSaturday(selectedDay)) return false;
    return parseInt(slot.split(':')[0]) >= 13;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            className="relative w-full max-w-[480px] bg-slate-900 border border-white/10 rounded-2xl overflow-hidden"
            initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/5">
              <div className="flex items-center gap-2">
                <CalendarCheck size={20} className="text-brand-500" />
                <h3 className="font-russo text-lg text-white">Prenota Appuntamento</h3>
              </div>
              <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors bg-transparent border-none cursor-pointer">
                <X size={20} />
              </button>
            </div>

            {/* Step 1: Calendar */}
            {step === 1 && (
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <button onClick={prevMonth} className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors border-none cursor-pointer">
                    <ChevronLeft size={18} />
                  </button>
                  <span className="font-russo text-white text-[15px]">{MONTHS[month]} {year}</span>
                  <button onClick={nextMonth} className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors border-none cursor-pointer">
                    <ChevronRight size={18} />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 mb-2">
                  {DAYS.map(d => (
                    <div key={d} className="text-center text-[11px] text-slate-500 font-medium py-1">{d}</div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.map((day, i) => (
                    <button
                      key={i}
                      disabled={isDisabled(day)}
                      onClick={() => handleDayClick(day)}
                      className={`h-10 rounded-lg text-sm font-medium transition-all border-none cursor-pointer
                        ${!day ? 'invisible' : ''}
                        ${isDisabled(day) ? 'text-slate-700 cursor-not-allowed bg-transparent' : ''}
                        ${!isDisabled(day) && day !== selectedDay ? 'text-slate-300 bg-white/5 hover:bg-brand-600/20 hover:text-white' : ''}
                        ${day === selectedDay ? 'bg-brand-600 text-white' : ''}
                        ${isSaturday(day) && !isDisabled(day) ? 'text-amber-400' : ''}
                      `}
                    >
                      {day}
                    </button>
                  ))}
                </div>

                <p className="text-slate-600 text-xs mt-3 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" /> Sabato: solo mattina (08:00–13:00)
                </p>
              </div>
            )}

            {/* Step 2: Time slots */}
            {step === 2 && (
              <div className="p-5">
                <button onClick={() => setStep(1)} className="flex items-center gap-1 text-brand-400 text-sm mb-4 bg-transparent border-none cursor-pointer hover:text-brand-300">
                  <ChevronLeft size={16} /> Torna al calendario
                </button>
                <p className="text-white font-semibold mb-1">
                  {selectedDay} {MONTHS[month]} {year}
                </p>
                <p className="text-slate-500 text-sm mb-4 flex items-center gap-1.5">
                  <Clock size={14} /> Scegli un orario disponibile
                </p>

                <div className="grid grid-cols-4 gap-2">
                  {SLOTS.map(slot => {
                    const taken = takenSlots.includes(slot);
                    const satPM = saturdayAfternoon(slot);
                    const disabled = taken || satPM;
                    return (
                      <button
                        key={slot}
                        disabled={disabled}
                        onClick={() => handleSlotClick(slot)}
                        className={`py-2.5 rounded-lg text-sm font-medium transition-all border-none cursor-pointer
                          ${disabled ? 'bg-white/3 text-slate-700 cursor-not-allowed line-through' : ''}
                          ${!disabled && slot !== selectedSlot ? 'bg-white/5 text-slate-300 hover:bg-brand-600/20 hover:text-white' : ''}
                          ${slot === selectedSlot ? 'bg-brand-600 text-white' : ''}
                        `}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-4 mt-4 text-xs text-slate-600">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-white/10 inline-block" /> Disponibile</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-slate-700 inline-block" /> Occupato</span>
                </div>

                {selectedSlot && (
                  <button className="btn-glow w-full justify-center mt-5 !py-3" onClick={handleConfirm}>
                    Conferma ore {selectedSlot}
                  </button>
                )}
              </div>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && (
              <div className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-500/15 flex items-center justify-center mx-auto mb-4">
                  <CalendarCheck size={32} className="text-green-500" />
                </div>
                <h4 className="font-russo text-xl text-white mb-2">Appuntamento Confermato!</h4>
                <p className="text-slate-400 text-sm mb-1">
                  <span className="text-white font-semibold">{selectedDay} {MONTHS[month]} {year}</span> alle ore <span className="text-white font-semibold">{selectedSlot}</span>
                </p>
                <p className="text-slate-500 text-xs mb-6">
                  Riceverai una conferma via SMS al numero fornito.
                </p>
                <p className="text-amber-400/80 text-xs bg-amber-500/5 border border-amber-500/10 rounded-lg p-3 mb-5">
                  ⚠️ Questo è un sito demo. Nessun appuntamento reale è stato prenotato.
                </p>
                <button onClick={handleReset} className="btn-outline w-full justify-center !py-3">
                  Chiudi
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
