import { useMemo, useState } from 'react'
import {
  LuChevronDown,
  LuMessageCircle,
  LuSend,
  LuCheck,
  LuClipboardList,
} from 'react-icons/lu'

import NavBar from '../../components/public-view/NavBar'
import Footer from '../../components/public-view/Footer'

const WHATSAPP_NUMBER = '254740063099'
const REQUESTS_STORAGE_KEY = 'goldroad_requests'

const categories = [
  {
    title: 'Pages Your Visitors Will See',
    description: 'The pages visitors can browse when they visit your website.',
    items: [
      ['Home', 'The first page visitors see.'],
      ['About Us', 'Your business or brand story.'],
      ['Our Services', 'What your business or brand offers.'],
      ['Products', 'Items that you sell through the site.'],
      ['Contact Us', 'How people can reach out to you.'],
      ['Gallery', 'Photos, videos and other files.'],
      ['Frequently Asked Questions (FAQs)', 'Answers to common questions.'],
      ['Testimonials', 'What your customers or audience say about your brand.'],
      ['Call To Action (CTA)', 'What you boldly tell visitors or customers to do.'],
    ],
  },
  {
    title: 'Things Visitors Will Do While in Your Site',
    description: 'Features visitors can interact with while browsing your website.',
    items: [
      ['Contact Form', 'How visitors notify or message you.'],
      ['WhatsApp Button', 'Visitors contact you on WhatsApp.'],
      ['Book An Appointment', 'Customers schedule visits.'],
      ['Make A Payment', 'Customers can pay you from their device.'],
      ['Create An Account', 'Visitors register to access additional properties, products or services.'],
      ['Sign In', 'Existing customers access their accounts.'],
      ['Search', 'Visitors find information.'],
      ['Download Documents', 'Visitors or customers download files.'],
    ],
  },
  {
    title: 'How Your Business/Brand Operates',
    description: 'Features that help you manage your website and business activities.',
    items: [
      ['Manage Products/Services', 'Add, edit and remove products or services.'],
      ['Manage Bookings', 'View and handle customer appointments.'],
      ['Manage Orders', 'Track customer purchases.'],
      ['Customer Records', 'Organise customer information.'],
      ['Web Dashboard', 'Manage your website content.'],
      ['Staff/Member Access', 'Allow employees or members to use custom features.'],
    ],
  },
  {
    title: 'Trust & Security',
    description: 'Measures that help protect your website and establish trust.',
    items: [
      ['Secure Website (SSL)', 'Protects information exchanged within your platform.'],
      ['Secure Payments', 'Adds payment protection measures, ensuring correct requests and confirmation.'],
      ['Policies and Terms', 'Explains how customer information is handled and the rules applied.'],
      ['Web Documentation', 'Explains website functionality, navigation and experience in detail.'],
      ['Email Verification', 'Confirms customer email addresses.'],
    ],
  },
  {
    title: 'Extra Features',
    description: 'Additional features for enterprise-level platforms and distinctive brands.',
    items: [
      ['Live Support Chat', 'Visitors communicate with your team.'],
      ['Maps & Location', 'Show where your business is.'],
      ['Social Media Links', 'Connect your social accounts.'],
      ['Newsletter', 'Let visitors subscribe to updates.'],
      ['Blog', 'Publish articles and news.'],
      ['Animations', 'Add movement and visual effects.'],
    ],
  },
]

const initialForm = {
  name: '',
  email: '',
  phone: '',
  country: '',
  organisation: '',
  subject: '',
  message: '',
}

export default function DescribeSite() {
  const [expanded, setExpanded] = useState({})
  const [selected, setSelected] = useState({})
  const [form, setForm] = useState(initialForm)
  const [notice, setNotice] = useState('')
  const [sendToWhatsapp, setSendToWhatsapp] = useState(false)

  const selectedCount = useMemo(
    () => Object.values(selected).filter(Boolean).length,
    [selected]
  )

  const selectedItems = useMemo(() => {
    return categories.flatMap((category, categoryIndex) =>
      category.items
        .map(([name]) => ({
          name,
          category: category.title,
          key: `${categoryIndex}-${name}`,
        }))
        .filter(item => selected[item.key])
    )
  }, [selected])

  const toggleCategory = index => {
    setExpanded(previous => ({
      ...previous,
      [index]: !previous[index],
    }))
  }

  const toggleItem = key => {
    setSelected(previous => ({
      ...previous,
      [key]: !previous[key],
    }))
  }

  const updateForm = event => {
    const { name, value } = event.target

    setForm(previous => ({
      ...previous,
      [name]: value,
    }))
  }

  const buildMessage = () => {
    const requirements = categories
      .map((category, index) => {
        const items = category.items
          .map(([name]) => name)
          .filter(name => selected[`${index}-${name}`])

        if (!items.length) return null

        return `${category.title}\n${items.map(item => `- ${item}`).join('\n')}`
      })
      .filter(Boolean)
      .join('\n\n')

    return [
      'GOLDROAD U1 — WEBSITE PROJECT ENQUIRY',
      '',
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone / WhatsApp: ${form.phone}`,
      `Country: ${form.country}`,
      `Organisation: ${form.organisation || 'Not provided'}`,
      `Subject: ${form.subject}`,
      '',
      'SELECTED WEBSITE REQUIREMENTS',
      requirements || 'No requirements selected.',
      '',
      'PROJECT DESCRIPTION',
      form.message,
    ].join('\n')
  }

  const validateForm = () => {
    if (!form.name.trim() || !form.email.trim() ||
        !form.phone.trim() || !form.country.trim() ||
        !form.subject.trim() || !form.message.trim()) {
      setNotice('Please complete all required fields before continuing.')
      return false
    }

    if (!selectedCount) {
      setNotice('Please select at least one website requirement.')
      return false
    }

    return true
  }

  const handleDirectSend = () => {
    setNotice('')

    if (!validateForm()) return

    const requestPayload = {
      id: `REQ-${Date.now()}`,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      country: form.country.trim(),
      organisation: form.organisation.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
      requirements: selectedItems.map(({ name, category }) => ({
        name,
        category,
      })),
      sendToWhatsapp,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }

    try {
      const existingRequests = JSON.parse(
        localStorage.getItem(REQUESTS_STORAGE_KEY) || '[]'
      )

      const updatedRequests = Array.isArray(existingRequests)
        ? [requestPayload, ...existingRequests]
        : [requestPayload]

      localStorage.setItem(
        REQUESTS_STORAGE_KEY,
        JSON.stringify(updatedRequests)
      )
    } catch {
      setNotice(
        'We could not save your request locally. Please try sending via WhatsApp instead.'
      )
      return
    }

    if (sendToWhatsapp) {
      const message = encodeURIComponent(buildMessage())
      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
        '_blank',
        'noopener,noreferrer'
      )
    }

    setForm(initialForm)
    setSelected({})
    setSendToWhatsapp(false)

    setNotice(
      sendToWhatsapp
        ? 'Your request has been sent to the admin dashboard and opened in WhatsApp.'
        : 'Your request has been sent to the admin dashboard.'
    )
  }

  return (
    <>
      <main className="describe-site-page">
        <NavBar />

        <section className="describe-hero">
          <span className="describe-eyebrow">LET'S BUILD SOMETHING</span>
          <h1>Describe Your Website</h1>
          <p>
            Tell us what you have in mind. Select the features you need,
            describe your project, and let our team help bring it to life.
          </p>
        </section>

        <section className="requirements-section">
          <div className="section-heading">
            <div>
              <span className="describe-eyebrow">YOUR WEBSITE REQUIREMENTS</span>
              <h2>What would you like your website to have?</h2>
              <p>
                Explore the categories below and select everything you'd
                like us to consider for your project.
              </p>
            </div>

            <div className="selection-counter">
              <LuClipboardList />
              <span>{selectedCount} selected</span>
            </div>
          </div>

          <div className="requirements-list">
            {categories.map((category, categoryIndex) => {
              const categorySelected = category.items.filter(
                ([name]) => selected[`${categoryIndex}-${name}`]
              ).length

              const isExpanded = Boolean(expanded[categoryIndex])

              return (
                <section
                  className={`requirement-accordion ${isExpanded ? 'is-expanded' : ''}`}
                  key={category.title}
                >
                  <button
                    type="button"
                    className="requirement-trigger"
                    onClick={() => toggleCategory(categoryIndex)}
                    aria-expanded={isExpanded}
                  >
                    <span className="requirement-number">
                      {String(categoryIndex + 1).padStart(2, '0')}
                    </span>

                    <span className="requirement-title-group">
                      <span className="requirement-title">{category.title}</span>
                      <span className="requirement-description">
                        {category.description}
                      </span>
                    </span>

                    <span className="requirement-count">
                      {categorySelected > 0 && `${categorySelected} selected`}
                    </span>

                    <LuChevronDown className="requirement-chevron" />
                  </button>

                  <div
                    className="requirement-content"
                    inert={!isExpanded}
                    aria-hidden={!isExpanded}
                  >
                    <div className="requirement-items">
                      {category.items.map(([name, description], itemIndex) => {
                        const key = `${categoryIndex}-${name}`
                        const isSelected = Boolean(selected[key])

                        return (
                          <label
                            className={`requirement-item ${isSelected ? 'item-selected' : ''}`}
                            key={name}
                          >
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleItem(key)}
                            />

                            <span className="custom-checkbox">
                              {isSelected && <LuCheck />}
                            </span>

                            <span className="item-number">
                              {itemIndex + 1}.
                            </span>

                            <span className="item-copy">
                              <span className="item-name">{name}</span>
                              <span className="item-description">
                                {description}
                              </span>
                            </span>
                          </label>
                        )
                      })}
                    </div>
                  </div>
                </section>
              )
            })}
          </div>
        </section>

        <section className="project-details-section">
          <div className="section-heading details-heading">
            <div>
              <span className="describe-eyebrow">ALMOST THERE</span>
              <h2>Tell us about your project</h2>
              <p>
                Share your contact details and give us a little more context
                about what you're looking to achieve.
              </p>
            </div>
          </div>

          <form
            className="project-form"
            onSubmit={event => event.preventDefault()}
          >
            <div className="form-grid">
              <label className="form-field">
                <span>Your Name <b>*</b></span>
                <input
                  name="name"
                  value={form.name}
                  onChange={updateForm}
                  placeholder="What do people call you?"
                  autoComplete="name"
                  required
                />
              </label>

              <label className="form-field">
                <span>Email <b>*</b></span>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={updateForm}
                  placeholder="Your email address"
                  autoComplete="email"
                  required
                />
              </label>

              <label className="form-field">
                <span>Phone / WhatsApp Number <b>*</b></span>
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={updateForm}
                  placeholder="0712345678 or 254712345678"
                  autoComplete="tel"
                  maxLength={15}
                  required
                />
                <small>Include your country code where possible.</small>
              </label>

              <label className="form-field">
                <span>Country <b>*</b></span>
                <input
                  name="country"
                  value={form.country}
                  onChange={updateForm}
                  placeholder="Where are you based?"
                  autoComplete="country-name"
                  required
                />
              </label>

              <label className="form-field">
                <span>Organisation <em>(optional)</em></span>
                <input
                  name="organisation"
                  value={form.organisation}
                  onChange={updateForm}
                  placeholder="If applicable"
                  autoComplete="organization"
                />
              </label>

              <label className="form-field">
                <span>Subject <b>*</b></span>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={updateForm}
                  placeholder="What is your project about?"
                  required
                />
              </label>
            </div>

            <label className="form-field message-field">
              <span>Your Message <b>*</b></span>
              <textarea
                name="message"
                value={form.message}
                onChange={updateForm}
                placeholder="Tell us about your business, your goals, and what you'd like your website to achieve..."
                rows={7}
                required
              />
            </label>

            <div className="project-summary">
              <div className="summary-heading">
                <LuClipboardList />
                <h3>Your Selected Requirements</h3>
                <span>{selectedCount}</span>
              </div>

              {selectedItems.length ? (
                <div className="summary-items">
                  {selectedItems.map(item => (
                    <span className="summary-tag" key={item.key}>
                      {item.name}
                    </span>
                  ))}
                </div>
              ) : (
                <p>Your selected requirements will appear here.</p>
              )}
            </div>

            {notice && (
              <div className="form-notice" role="status">
                {notice}
              </div>
            )}

            <label className="whatsapp-option">
              <input
                type="checkbox"
                checked={sendToWhatsapp}
                onChange={event => setSendToWhatsapp(event.target.checked)}
              />

              <span className="whatsapp-option-check">
                {sendToWhatsapp && <LuCheck />}
              </span>

              <LuMessageCircle />

              <span>Send also to WhatsApp</span>
            </label>

            <div className="submission-actions">
              <button
                type="button"
                className="submission-button direct-button"
                onClick={handleDirectSend}
              >
                <LuSend />
                Direct Send
              </button>
            </div>

            <p className="submission-note">
              Review your information before sending. Our team will get back
              to you to discuss your project.
            </p>
          </form>
        </section>

        <Footer />
      </main>

      <style>{`
        .describe-site-page {
          --ds-gold: #D4A017;
          --ds-teal: #0D7377;
          --ds-bg: #0A0A0F;
          --ds-card: #111118;
          --ds-muted: #1A1A24;
          --ds-text: #F5F5F5;
          --ds-card-text: #F0EDE6;
          --ds-muted-text: #8A8A9A;
          --ds-border: #2A2A38;

          min-height: 100vh;
          color: var(--ds-text);
          background: var(--ds-bg);
        }

        [data-theme="light"] .describe-site-page {
          --ds-bg: #F7F6F2;
          --ds-card: #FFFFFF;
          --ds-muted: #F0EFEA;
          --ds-text: #17171D;
          --ds-card-text: #25252B;
          --ds-muted-text: #777783;
          --ds-border: #E1DFD7;
        }

        .describe-site-page * {
          box-sizing: border-box;
        }

        .describe-hero,
        .requirements-section,
        .project-details-section {
          width: min(1100px, calc(100% - 48px));
          margin-inline: auto;
        }

        .describe-hero {
          padding: 100px 0 72px;
          text-align: center;
        }

        .describe-eyebrow {
          display: inline-block;
          color: var(--ds-gold);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .describe-hero h1 {
          margin: 18px 0;
          color: var(--ds-text);
          font-size: clamp(36px, 6vw, 58px);
          font-weight: 750;
          letter-spacing: -2px;
        }

        .describe-hero p,
        .section-heading p {
          max-width: 660px;
          margin: 0 auto;
          color: var(--ds-muted-text);
          font-size: 15px;
          line-height: 1.8;
        }

        .section-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 28px;
        }

        .section-heading h2 {
          margin: 12px 0;
          color: var(--ds-text);
          font-size: clamp(25px, 4vw, 34px);
          letter-spacing: -1px;
        }

        .section-heading p {
          margin: 0;
        }

        .selection-counter {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          gap: 9px;
          padding: 12px 16px;
          border: 1px solid var(--ds-border);
          border-radius: 10px;
          color: var(--ds-gold);
          font-size: 13px;
        }

        .selection-counter svg {
          font-size: 17px;
        }

        .requirements-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .requirement-accordion {
          overflow: hidden;
          border: 1px solid var(--ds-border);
          border-radius: 13px;
          background: var(--ds-card);
        }

        .requirement-trigger {
          display: flex;
          width: 100%;
          min-height: 92px;
          align-items: center;
          gap: 18px;
          padding: 20px 24px;
          border: 0;
          color: var(--ds-text);
          background: transparent;
          text-align: left;
          cursor: pointer;
        }

        .requirement-number {
          color: var(--ds-gold);
          font-size: 17px;
          font-weight: 800;
        }

        .requirement-title-group {
          display: flex;
          flex: 1;
          flex-direction: column;
          gap: 6px;
        }

        .requirement-title {
          color: var(--ds-card-text);
          font-size: 16px;
          font-weight: 700;
        }

        .requirement-description {
          color: var(--ds-muted-text);
          font-size: 12px;
          line-height: 1.5;
        }

        .requirement-count {
          color: var(--ds-teal);
          font-size: 12px;
          white-space: nowrap;
        }

        .requirement-chevron {
          flex-shrink: 0;
          color: var(--ds-muted-text);
          font-size: 20px;
          transition: transform 220ms ease;
        }

        .is-expanded .requirement-chevron {
          transform: rotate(180deg);
        }

        .requirement-content {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 250ms ease;
        }

        .is-expanded .requirement-content {
          grid-template-rows: 1fr;
        }

        .requirement-items {
          min-height: 0;
          overflow: hidden;
          padding: 0 24px;
        }

        .is-expanded .requirement-items {
          padding-bottom: 22px;
        }

        .requirement-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 15px 12px;
          border-top: 1px solid var(--ds-border);
          cursor: pointer;
        }

        .requirement-item input {
          position: absolute;
          width: 1px;
          height: 1px;
          opacity: 0;
        }

        .custom-checkbox {
          display: grid;
          width: 19px;
          height: 19px;
          flex-shrink: 0;
          place-items: center;
          margin-top: 2px;
          border: 1px solid var(--ds-muted-text);
          border-radius: 5px;
          color: #fff;
          font-size: 13px;
        }

        .item-selected .custom-checkbox {
          border-color: var(--ds-gold);
          background: var(--ds-gold);
        }

        .item-number {
          color: var(--ds-muted-text);
          font-size: 13px;
        }

        .item-copy {
          display: flex;
          flex: 1;
          flex-direction: column;
          gap: 5px;
        }

        .item-name {
          color: var(--ds-card-text);
          font-size: 14px;
          font-weight: 650;
        }

        .item-description {
          color: var(--ds-muted-text);
          font-size: 12px;
          line-height: 1.5;
        }

        .project-details-section {
          padding: 100px 0;
        }

        .details-heading {
          margin-bottom: 30px;
        }

        .project-form {
          padding: clamp(20px, 4vw, 38px);
          border: 1px solid var(--ds-border);
          border-radius: 16px;
          background: var(--ds-card);
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 26px 24px;
        }

        .form-field {
          display: flex;
          min-width: 0;
          flex-direction: column;
          gap: 10px;
        }

        .form-field > span {
          color: var(--ds-card-text);
          font-size: 12px;
          font-weight: 750;
          letter-spacing: .7px;
          text-transform: uppercase;
        }

        .form-field b {
          color: #D85B5B;
        }

        .form-field em {
          color: var(--ds-muted-text);
          font-size: 11px;
          font-style: normal;
          font-weight: 400;
          text-transform: none;
        }

        .form-field input,
        .form-field textarea {
          width: 100%;
          min-width: 0;
          padding: 16px 18px;
          border: 1px solid var(--ds-border);
          border-radius: 11px;
          outline: none;
          color: var(--ds-text);
          background: var(--ds-bg);
          font: inherit;
          font-size: 14px;
          transition: border-color 180ms ease;
        }

        .form-field input:focus,
        .form-field textarea:focus {
          border-color: var(--ds-gold);
        }

        .form-field input::placeholder,
        .form-field textarea::placeholder {
          color: var(--ds-muted-text);
          opacity: .8;
        }

        .form-field small {
          color: var(--ds-muted-text);
          font-size: 11px;
        }

        .message-field {
          margin-top: 28px;
        }

        .form-field textarea {
          min-height: 170px;
          resize: vertical;
          line-height: 1.7;
        }

        .project-summary {
          margin-top: 28px;
          padding: 20px;
          border: 1px solid var(--ds-border);
          border-radius: 12px;
          background: var(--ds-bg);
        }

        .summary-heading {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .summary-heading svg {
          color: var(--ds-gold);
          font-size: 19px;
        }

        .summary-heading h3 {
          flex: 1;
          margin: 0;
          color: var(--ds-card-text);
          font-size: 14px;
        }

        .summary-heading > span {
          color: var(--ds-muted-text);
          font-size: 12px;
        }

        .project-summary > p {
          margin: 15px 0 0;
          color: var(--ds-muted-text);
          font-size: 13px;
        }

        .summary-items {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-top: 16px;
        }

        .summary-tag {
          padding: 7px 11px;
          border: 1px solid var(--ds-border);
          border-radius: 7px;
          color: var(--ds-card-text);
          background: var(--ds-card);
          font-size: 11px;
        }

        .form-notice {
          margin-top: 20px;
          padding: 13px 15px;
          border: 1px solid var(--ds-gold);
          border-radius: 9px;
          color: var(--ds-card-text);
          font-size: 13px;
          line-height: 1.5;
        }

        .whatsapp-option {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 28px;
          padding: 15px 16px;
          border: 1px solid var(--ds-border);
          border-radius: 11px;
          background: var(--ds-bg);
          color: var(--ds-card-text);
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          user-select: none;
          transition: border-color 180ms ease;
        }

        .whatsapp-option:hover {
          border-color: var(--ds-gold);
        }

        .whatsapp-option input {
          position: absolute;
          width: 1px;
          height: 1px;
          opacity: 0;
        }

        .whatsapp-option-check {
          display: grid;
          width: 19px;
          height: 19px;
          flex-shrink: 0;
          place-items: center;
          border: 1px solid var(--ds-muted-text);
          border-radius: 5px;
          color: #fff;
          font-size: 13px;
          transition: border-color 180ms ease, background 180ms ease;
        }

        .whatsapp-option input:checked + .whatsapp-option-check {
          border-color: var(--ds-gold);
          background: var(--ds-gold);
        }

        .whatsapp-option input:focus-visible + .whatsapp-option-check {
          outline: 2px solid var(--ds-gold);
          outline-offset: 2px;
        }

        .whatsapp-option > svg {
          flex-shrink: 0;
          color: #168B58;
          font-size: 18px;
        }

        .submission-actions {
          display: grid;
          grid-template-columns: 1fr;
          gap: 14px;
          margin-top: 14px;
        }

        .submission-button {
          display: flex;
          min-height: 54px;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: 1px solid transparent;
          border-radius: 10px;
          font: inherit;
          font-size: 14px;
          font-weight: 750;
          cursor: pointer;
          transition: background 180ms ease, color 180ms ease;
        }

        .submission-button svg {
          font-size: 18px;
        }

        .direct-button {
          border-color: var(--ds-gold);
          color: var(--ds-gold);
          background: transparent;
        }

        .direct-button:hover {
          color: var(--ds-bg);
          background: var(--ds-gold);
        }

        .submission-note {
          margin: 17px 0 0;
          color: var(--ds-muted-text);
          font-size: 11px;
          line-height: 1.6;
          text-align: center;
        }

        @media (max-width: 700px) {
          .describe-hero {
            padding: 75px 0 55px;
          }

          .section-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .selection-counter {
            align-self: flex-start;
          }

          .requirement-trigger {
            gap: 12px;
            padding: 17px 15px;
          }

          .requirement-title {
            font-size: 14px;
          }

          .requirement-description {
            font-size: 11px;
          }

          .requirement-count {
            font-size: 10px;
          }

          .requirement-items {
            padding-inline: 14px;
          }

          .form-grid {
            grid-template-columns: 1fr;
          }

          .project-details-section {
            padding: 75px 0;
          }
        }

        @media (max-width: 460px) {
          .describe-hero,
          .requirements-section,
          .project-details-section {
            width: calc(100% - 32px);
          }

          .requirement-trigger {
            flex-wrap: wrap;
          }

          .requirement-count {
            margin-left: auto;
          }

          .requirement-chevron {
            font-size: 17px;
          }

          .submission-actions {
            grid-template-columns: 1fr;
          }

          .project-form {
            padding: 18px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .describe-site-page *,
          .describe-site-page *::before,
          .describe-site-page *::after {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </>
  )
}