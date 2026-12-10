import { useEffect, useRef, useState } from 'react'
import './authentication.css'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const emptyForm = {
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
}

function validate(form, mode) {
    const errors = {}

    if (mode === 'signup') {
        if (!form.fullName.trim()) {
            errors.fullName = 'Please enter your full name.'
        } else if (form.fullName.trim().length < 3) {
            errors.fullName = 'Name must be at least 3 characters.'
        }
    }

    if (!form.email.trim()) {
        errors.email = 'Please enter your email address.'
    } else if (!emailPattern.test(form.email.trim())) {
        errors.email = 'Please enter a valid email address.'
    }

    if (!form.password) {
        errors.password = 'Please enter your password.'
    } else if (form.password.length < 8) {
        errors.password = 'Password must be at least 8 characters.'
    }

    if (mode === 'signup') {
        if (!form.confirmPassword) {
            errors.confirmPassword = 'Please confirm your password.'
        } else if (form.confirmPassword !== form.password) {
            errors.confirmPassword = 'Passwords do not match.'
        }
    }

    return errors
}

function EyeIcon({ open }) {
    return (
        <svg
            viewBox='0 0 24 24'
            width='18'
            height='18'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.6'
            strokeLinecap='round'
            strokeLinejoin='round'
            aria-hidden='true'
        >
            {open ? (
                <>
                    <path d='M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z' />
                    <circle cx='12' cy='12' r='2.6' />
                </>
            ) : (
                <>
                    <path d='M3 3l18 18' />
                    <path d='M10.6 6.2A10.8 10.8 0 0 1 12 6c6 0 9.5 6 9.5 6a17.4 17.4 0 0 1-3.2 3.8' />
                    <path d='M6.5 7.6A17 17 0 0 0 2.5 12s3.5 6 9.5 6a10.5 10.5 0 0 0 4.3-.9' />
                    <path d='M9.9 10a3 3 0 0 0 4.2 4.2' />
                </>
            )}
        </svg>
    )
}

function Auth() {
    const [mode, setMode] = useState('login')
    const [form, setForm] = useState(emptyForm)
    const [errors, setErrors] = useState({})
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [remember, setRemember] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [status, setStatus] = useState('')

    const timer = useRef(null)

    useEffect(() => {
        return () => window.clearTimeout(timer.current)
    }, [])

    const isSignup = mode === 'signup'
    const fieldIndex = isSignup ? 1 : 0

    const handleChange = (event) => {
        const { name, value } = event.target

        setForm((current) => ({ ...current, [name]: value }))
        setErrors((current) => ({ ...current, [name]: '' }))
    }

    const switchMode = (nextMode) => {
        window.clearTimeout(timer.current)
        setMode(nextMode)
        setErrors({})
        setStatus('')
        setSubmitting(false)
        setShowPassword(false)
        setShowConfirmPassword(false)
        setForm((current) => ({ ...emptyForm, email: current.email }))
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        const nextErrors = validate(form, mode)
        setErrors(nextErrors)

        if (Object.keys(nextErrors).length > 0) {
            setStatus('')
            return
        }

        window.clearTimeout(timer.current)
        setStatus('')
        setSubmitting(true)

        timer.current = window.setTimeout(() => {
            setSubmitting(false)
            setStatus('Preview only: the form is valid, but no server is connected yet.')
        }, 1200)
    }

    const handleForgot = (event) => {
        event.preventDefault()
        setStatus('Password reset is not connected yet.')
    }

    const serviceNames = ['Cells', 'Bones', 'Brain', 'Heart', 'Muscles', 'Nerves']

    return (
        <div className='loginContainer'>
            <div className='loginBackdrop' aria-hidden='true'>
                <span className='loginOrb loginOrbOne' />
                <span className='loginOrb loginOrbTwo' />
                <span className='loginGrid' />
            </div>

            <div className='loginCard'>
                <header className='loginHead'>
                    <span className='loginMark' aria-hidden='true'>
                        <span />
                    </span>
                    <h3>{isSignup ? 'Create your account' : 'Welcome back'}</h3>
                    <p>
                        {isSignup
                            ? 'Start exploring the human body, one layer at a time.'
                            : 'Sign in to continue your journey through Anatomica.'}
                    </p>
                </header>

                <form className='inputs' key={mode} onSubmit={handleSubmit} noValidate>
                    {isSignup && (
                        <div
                            className={'authField' + (errors.fullName ? ' hasError' : '')}
                            style={{ '--i': 0 }}
                        >
                            <label htmlFor='fullName'>Full name</label>
                            <div className='authControl'>
                                <input
                                    id='fullName'
                                    name='fullName'
                                    type='text'
                                    placeholder='Ada Lovelace'
                                    autoComplete='name'
                                    value={form.fullName}
                                    onChange={handleChange}
                                />
                            </div>
                            {errors.fullName && (
                                <p className='authError' role='alert'>
                                    {errors.fullName}
                                </p>
                            )}
                        </div>
                    )}

                    <div
                        className={'authField' + (errors.email ? ' hasError' : '')}
                        style={{ '--i': fieldIndex }}
                    >
                        <label htmlFor='email'>Email</label>
                        <div className='authControl'>
                            <input
                                id='email'
                                name='email'
                                type='email'
                                placeholder='grace@anatomica.com'
                                autoComplete='email'
                                value={form.email}
                                onChange={handleChange}
                            />
                        </div>
                        {errors.email && (
                            <p className='authError' role='alert'>
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div
                        className={'authField' + (errors.password ? ' hasError' : '')}
                        style={{ '--i': fieldIndex + 1 }}
                    >
                        <label htmlFor='password'>Password</label>
                        <div className='authControl authControlPassword'>
                            <input
                                id='password'
                                name='password'
                                type={showPassword ? 'text' : 'password'}
                                placeholder={isSignup ? 'At least 8 characters' : 'Your password'}
                                autoComplete={isSignup ? 'new-password' : 'current-password'}
                                value={form.password}
                                onChange={handleChange}
                            />
                            <button
                                type='button'
                                className='authToggle'
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                                aria-pressed={showPassword}
                                onClick={() => setShowPassword((value) => !value)}
                            >
                                <EyeIcon open={showPassword} />
                            </button>
                        </div>
                        {errors.password && (
                            <p className='authError' role='alert'>
                                {errors.password}
                            </p>
                        )}
                    </div>

                    {isSignup && (
                        <div
                            className={
                                'authField' + (errors.confirmPassword ? ' hasError' : '')
                            }
                            style={{ '--i': fieldIndex + 2 }}
                        >
                            <label htmlFor='confirmPassword'>Confirm password</label>
                            <div className='authControl authControlPassword'>
                                <input
                                    id='confirmPassword'
                                    name='confirmPassword'
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    placeholder='Repeat your password'
                                    autoComplete='new-password'
                                    value={form.confirmPassword}
                                    onChange={handleChange}
                                />
                                <button
                                    type='button'
                                    className='authToggle'
                                    aria-label={
                                        showConfirmPassword
                                            ? 'Hide confirm password'
                                            : 'Show confirm password'
                                    }
                                    aria-pressed={showConfirmPassword}
                                    onClick={() => setShowConfirmPassword((value) => !value)}
                                >
                                    <EyeIcon open={showConfirmPassword} />
                                </button>
                            </div>
                            {errors.confirmPassword && (
                                <p className='authError' role='alert'>
                                    {errors.confirmPassword}
                                </p>
                            )}
                        </div>
                    )}

                    {!isSignup && (
                        <div className='authRow' style={{ '--i': fieldIndex + 2 }}>
                            <label className='authRemember'>
                                <input
                                    type='checkbox'
                                    checked={remember}
                                    onChange={(event) => setRemember(event.target.checked)}
                                />
                                <span>Remember me</span>
                            </label>
                            <a className='authLink' href='#forgot' onClick={handleForgot}>
                                Forgot password?
                            </a>
                        </div>
                    )}

                    <button
                        type='submit'
                        className='authSubmit'
                        style={{ '--i': fieldIndex + 3 }}
                        disabled={submitting}
                        aria-busy={submitting}
                    >
                        {submitting ? (
                            <>
                                <span className='authSpinner' aria-hidden='true' />
                                {isSignup ? 'Creating account' : 'Signing in'}
                            </>
                        ) : isSignup ? (
                            'Create Account'
                        ) : (
                            'Sign In'
                        )}
                    </button>

                    {status && (
                        <p className='authNote' role='status'>
                            {status}
                        </p>
                    )}
                </form>

                <p className='authSwitch'>
                    {isSignup ? 'Already have an account?' : 'New to Anatomica?'}
                    <button
                        type='button'
                        className='authSwitchButton'
                        onClick={() => switchMode(isSignup ? 'login' : 'signup')}
                    >
                        {isSignup ? 'Sign in' : 'Create an account'}
                    </button>
                </p>
            </div>

            <aside className='loginShowcase' aria-hidden='true'>
                <span className='loginShowcaseGlow' />
                <div className='loginShowcaseBody'>
                    <p className='loginEyebrow'>Anatomy, reimagined</p>
                    <h4>Every system, layer by layer.</h4>
                    <p className='loginShowcaseText'>
                        Clear, guided visuals of the human body for students, teachers and the
                        endlessly curious.
                    </p>
                </div>

                <div className='loginDiagram'>
                    <svg className='loginLines' viewBox='0 0 100 100' preserveAspectRatio='none'>
                        <path d='M18 16 L50 46 L82 16' />
                        <path d='M10 50 L50 46 L92 46' />
                        <path d='M22 84 L50 46 L84 88' />
                        <path d='M50 86 L50 46' />
                    </svg>

                    <span className='loginNode loginNodeOne'>
                        <span className='loginDot' />
                        Cells
                    </span>
                    <span className='loginNode loginNodeTwo'>
                        <span className='loginDot' />
                        Bones
                    </span>
                    <span className='loginNode loginNodeThree'>
                        <span className='loginDot' />
                        Brain
                    </span>
                    <span className='loginNodeCore'>
                        <span className='loginMark' aria-hidden='true'>
                            <span />
                        </span>
                    </span>
                    <span className='loginNode loginNodeFour'>
                        <span className='loginDot' />
                        Heart
                    </span>
                    <span className='loginNode loginNodeFive'>
                        <span className='loginDot' />
                        Muscles
                    </span>
                    <span className='loginNode loginNodeSix'>
                        <span className='loginDot' />
                        Nerves
                    </span>
                </div>

                <p className='loginShowcaseFoot'>{serviceNames.length} systems to explore</p>
            </aside>
        </div>
    )
}

export default Auth;
