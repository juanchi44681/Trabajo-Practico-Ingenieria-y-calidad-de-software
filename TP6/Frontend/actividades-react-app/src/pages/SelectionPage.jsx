import React from 'react';
import Card from '../components/ui/card';


// Cupos fijos por actividad (fallback si no viene a.cupoMax desde App.jsx)
const CUPOS_FIJOS = { Safari: 8, Tirolesa: 10, Palestra: 12, Jardinería: 12 };

export default function SelectionPage({
  activities,
  selectedActivity,
  handleActivitySelect,
  numParticipants,
  setNumParticipants,
  handleStartEnrollment,
}) {
  return (
    <div className="selection-page">
      <header className="selection-header">
        <h1 className="selection-title">¡Reserva tu Aventura en EcoHarmony Park!</h1>
        <p className="selection-sub">1. Elige una actividad para comenzar la inscripción.</p>
      </header>

      <div className="cards-container">
        {activities.map((a, idx) => {
          const cupoMax = a.cupoMax ?? CUPOS_FIJOS[a.title] ?? CUPOS_FIJOS[a.actividad];
          // 🔹 Calculamos cupos disponibles y si hay algún turno con cupos suficientes
          const totalDisponibles = (a.turnos || []).reduce(
            (acc, t) => acc + (t.cupo_disponible || 0),
            0
          );
          const turnosConCupo = (a.turnos || []).filter(
            (t) => (t.cupo_disponible || 0) > 0
          ).length;
          const tieneTurnoSuficiente = (a.turnos || []).some(
            (t) => (t.cupo_disponible || 0) >= numParticipants
          );

          const isSelected =
            selectedActivity && selectedActivity.title === a.title;

          return (
            <div
              key={idx}
              className={`card-wrapper ${!tieneTurnoSuficiente ? 'card--disabled' : ''}`}
              title={
                !tieneTurnoSuficiente
                  ? `No hay turnos con ${numParticipants} lugar(es) disponibles`
                  : ''
              }
              onClick={() => {
                if (tieneTurnoSuficiente) handleActivitySelect(a);
              }}
              style={{
                cursor: tieneTurnoSuficiente ? 'pointer' : 'not-allowed',
                opacity: tieneTurnoSuficiente ? 1 : 0.5,
              }}
            >
              <div
                className={`card ${isSelected ? 'card--selected' : 'card--unselected'}`}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => { if (e.key === 'Enter') handleActivitySelect(a); }}
              >
                <div className="card__icon" aria-hidden>{a.icon}</div>
                <div className="card__body">
                  <h3 className="card__title">{a.title}</h3>
                  <p className="card__desc">{`${a.description} · ${turnosConCupo} horarios con cupo · ${totalDisponibles} lugares totales`}</p>
                </div>
                {cupoMax != null && (
                  <span className="cupo-max-tag">
                    Cupo máx: {cupoMax}
                  </span>
                )}
                {isSelected && <div className="card__tag">SELECCIONADA</div>}
              </div>
            </div>
          );
        })}
      </div>

      {selectedActivity && (
        <div className="selection-controls">
          <label className="participants-label">
            <span>Cantidad de Participantes:</span>
            <input
              type="number"
              value={numParticipants}
              onChange={(e) =>
                setNumParticipants(Math.max(1, parseInt(e.target.value) || 1))
              }
              min="1"
              className="participants-input"
            />
          </label>

          <button
            onClick={handleStartEnrollment}
            className="btn btn--primary"
          >
            2. Continuar a la Inscripción ({numParticipants} P.)
          </button>
        </div>
      )}
    </div>
  );
}
