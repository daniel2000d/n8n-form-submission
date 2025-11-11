import React, { useState } from 'react'
import './Form.css'

function Form() {
  const [formData, setFormData] = useState({
    nume: '',
    email: '',
    telefon: '',
    adresa: '',
    cnp: '',
    dataNasterii: '',
    meserie: '',
    observatii: '',
    acord: false
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const response = await fetch('http://localhost:5678/webhook-test/process-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      console.log('Răspuns de la n8n:', result)
      
      setSubmitStatus('success')
      setFormData({
        nume: '',
        email: '',
        telefon: '',
        adresa: '',
        cnp: '',
        dataNasterii: '',
        meserie: '',
        observatii: '',
        acord: false
      })
    } catch (error) {
      console.error('Eroare la trimiterea formularului:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <div className="form-header">
          <h1>Formular de Înregistrare</h1>
          <p>Completează datele de mai jos pentru a continua</p>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="nume">Nume complet *</label>
            <input
              type="text"
              id="nume"
              name="nume"
              value={formData.nume}
              onChange={handleChange}
              placeholder="Introduceți numele complet"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="exemplu@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="telefon">Telefon</label>
            <input
              type="tel"
              id="telefon"
              name="telefon"
              value={formData.telefon}
              onChange={handleChange}
              placeholder="+40 123 456 789"
            />
          </div>

          <div className="form-group">
            <label htmlFor="adresa">Adresă</label>
            <input
              type="text"
              id="adresa"
              name="adresa"
              value={formData.adresa}
              onChange={handleChange}
              placeholder="Strada, număr, oraș"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="cnp">CNP</label>
              <input
                type="text"
                id="cnp"
                name="cnp"
                value={formData.cnp}
                onChange={handleChange}
                placeholder="1234567890123"
                maxLength="13"
              />
            </div>

            <div className="form-group">
              <label htmlFor="dataNasterii">Data nașterii</label>
              <input
                type="date"
                id="dataNasterii"
                name="dataNasterii"
                value={formData.dataNasterii}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="meserie">Meserie/Ocupație</label>
            <input
              type="text"
              id="meserie"
              name="meserie"
              value={formData.meserie}
              onChange={handleChange}
              placeholder="Ex: Programator, Designer, etc."
            />
          </div>

          <div className="form-group">
            <label htmlFor="observatii">Observații</label>
            <textarea
              id="observatii"
              name="observatii"
              value={formData.observatii}
              onChange={handleChange}
              rows="4"
              placeholder="Informații suplimentare (opțional)"
            />
          </div>

          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                id="acord"
                name="acord"
                checked={formData.acord}
                onChange={handleChange}
                required
              />
              <span>Accept termenii și condițiile *</span>
            </label>
          </div>

          <button
            type="submit"
            className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="spinner"></span>
                Se trimite...
              </>
            ) : (
              'Trimite formularul'
            )}
          </button>

          {submitStatus === 'success' && (
            <div className="message success-message">
              ✓ Formularul a fost trimis cu succes!
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="message error-message">
              ✗ A apărut o eroare. Te rugăm să încerci din nou.
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

export default Form

