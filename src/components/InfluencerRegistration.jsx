import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const InfluencerRegistration = () => {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    firstName: '',
    tags: '',
    description: '',
    email: '',
    password: '',
    facebookUsername: '',
    tiktokUsername: '',
    linkedinUsername: '',
    youtubeUsername: ''
  });
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCodeChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newCode = [...verificationCode];
      newCode[index] = value;
      setVerificationCode(newCode);

      // Auto-focus next input
      if (value && index < 4) {
        document.getElementById(`code-${index + 1}`)?.focus();
      }
    }
  };

  const handleNextStep = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      // Simulate sending verification code
      setStep(3);
    } else if (step === 3) {
      // Simulate verification
      setIsVerifying(true);
      setTimeout(() => {
        setIsVerifying(false);
        setStep(4);
      }, 1500);
    } else if (step === 4) {
      setStep(5);
    }
  };

  const handleResendEmail = () => {
    alert('Code renvoyé à votre adresse email');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-8 mt-10">
      <div className="w-full max-w-xl bg-[#F9FAFB] p-8 rounded-2xl mt-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-[#4F46E5] mb-2">Starduste</h1>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-black mb-4">Inscription influenceur</h2>
          <p className="text-gray-600 text-lg">
            {step === 1 && "Complétez votre profils avec vos réseaux tags et description."}
            {step === 2 && "Créez votre compte influenceur avec votre e-mail et mot de passe"}
            {step === 3 && "Pour confirmer votre email de votre compte saisissez le code que nous avons envoyé à l'adresse suivante :"}
            {step === 4 && "Créez votre compte influenceur avec votre e-mail et mot de passe"}
            {step === 5 && "Complétez votre profils avec vos réseaux tags et description."}
          </p>
        </div>

        {/* Step 1: Username, FirstName, Tags, Description */}
        {step === 1 && (
          <div className="space-y-4">
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              placeholder="Selena"
              className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:border-[#4F46E5] transition"
            />

            <div className="relative">
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                placeholder="Prenom"
                className="w-full px-6 py-4 pl-12 border-2 border-gray-200 rounded-xl text-lg text-gray-500 focus:outline-none focus:border-[#4F46E5] transition bg-gray-50"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
            </div>

            <div className="relative">
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleInputChange}
                placeholder="Tags"
                className="w-full px-6 py-4 pl-12 border-2 border-gray-200 rounded-xl text-lg text-gray-500 focus:outline-none focus:border-[#4F46E5] transition bg-gray-50"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">#</div>
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Description"
              rows="4"
              className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl text-lg text-gray-500 focus:outline-none focus:border-[#4F46E5] transition bg-gray-50 resize-none"
            />

            <button
              onClick={handleNextStep}
              className="w-full bg-[#4F46E5] text-white py-4 rounded-xl text-lg font-semibold hover:bg-[#4338CA] transition mt-6"
            >
              Suivante
            </button>
          </div>
        )}

        {/* Step 2: Email & Password */}
        {step === 2 && (
          <div className="space-y-4">
            <input
              type="text"
              value="Selena"
              disabled
              className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl text-lg bg-white"
            />

            <div className="relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Votre email"
                className="w-full px-6 py-4 pl-12 border-2 border-gray-200 rounded-xl text-lg text-gray-500 focus:outline-none focus:border-[#4F46E5] transition bg-gray-50"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Mot de passe"
                className="w-full px-6 py-4 pl-12 pr-12 border-2 border-gray-200 rounded-xl text-lg text-gray-500 focus:outline-none focus:border-[#4F46E5] transition bg-gray-50"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <div className="text-center py-2">
              <p className="text-gray-700">
                Vous avez déjà un compte ? <a href="#" className="text-[#4F46E5] font-semibold hover:underline">Se connecter</a>
              </p>
            </div>

            <button
              onClick={handleNextStep}
              className="w-full bg-[#4F46E5] text-white py-4 rounded-xl text-lg font-semibold hover:bg-[#4338CA] transition"
            >
              Créer mon compte
            </button>

            <div className="text-center py-4">
              <p className="text-gray-500 mb-4">Ou continuer avec</p>
              <div className="flex justify-center gap-6">
                <button className="w-14 h-14 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center hover:border-[#4F46E5] transition">
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                </button>
                <button className="w-14 h-14 rounded-full bg-black flex items-center justify-center hover:bg-gray-800 transition">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                </button>
                <button className="w-14 h-14 rounded-full bg-[#1877F2] flex items-center justify-center hover:bg-[#166FE5] transition">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Email Verification */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <p className="text-gray-800 font-semibold text-lg">
                selena@starduste-services.com
              </p>
            </div>

            <div className="flex justify-center gap-3 mb-8">
              {verificationCode.map((digit, index) => (
                <input
                  key={index}
                  id={`code-${index}`}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleCodeChange(index, e.target.value)}
                  className="w-16 h-16 text-center text-2xl font-bold border-2 border-[#4F46E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5] transition"
                />
              ))}
            </div>

            <button
              onClick={handleNextStep}
              disabled={isVerifying || verificationCode.some(d => !d)}
              className="w-full bg-[#4F46E5] text-white py-4 rounded-xl text-lg font-semibold hover:bg-[#4338CA] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isVerifying ? (
                <svg className="animate-spin h-6 w-6 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
              ) : (
                "Vérifier"
              )}
            </button>

            <div className="text-center">
              <button
                onClick={handleResendEmail}
                className="text-gray-600 hover:text-[#4F46E5] transition"
              >
                Vous n'avez pas reçu d'e-mail ? Renvoyer un e-mail
              </button>
            </div>

            <div className="flex justify-center pt-8">
              <div className="text-gray-300 text-4xl font-bold">Starduste</div>
            </div>
          </div>
        )}

        {/* Step 4: Repeat Email & Password (same as step 2) */}
        {step === 4 && (
          <div className="space-y-4">
            <input
              type="text"
              value="Selena"
              disabled
              className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl text-lg bg-white"
            />

            <div className="relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Votre email"
                className="w-full px-6 py-4 pl-12 border-2 border-gray-200 rounded-xl text-lg text-gray-500 focus:outline-none focus:border-[#4F46E5] transition bg-gray-50"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Mot de passe"
                className="w-full px-6 py-4 pl-12 pr-12 border-2 border-gray-200 rounded-xl text-lg text-gray-500 focus:outline-none focus:border-[#4F46E5] transition bg-gray-50"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <div className="text-center py-2">
              <p className="text-gray-700">
                Vous avez déjà un compte ? <a href="#" className="text-[#4F46E5] font-semibold hover:underline">Se connecter</a>
              </p>
            </div>

            <button
              onClick={handleNextStep}
              className="w-full bg-[#4F46E5] text-white py-4 rounded-xl text-lg font-semibold hover:bg-[#4338CA] transition"
            >
              Créer mon compte
            </button>

            <div className="text-center py-4">
              <p className="text-gray-500 mb-4">Ou continuer avec</p>
              <div className="flex justify-center gap-6">
                <button className="w-14 h-14 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center hover:border-[#4F46E5] transition">
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                </button>
                <button className="w-14 h-14 rounded-full bg-black flex items-center justify-center hover:bg-gray-800 transition">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                </button>
                <button className="w-14 h-14 rounded-full bg-[#1877F2] flex items-center justify-center hover:bg-[#166FE5] transition">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Social Media Usernames */}
        {step === 5 && (
          <div className="space-y-4">
            <input
              type="text"
              value="Selena"
              disabled
              className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl text-lg bg-white"
            />

            <div className="relative">
              <input
                type="text"
                name="facebookUsername"
                value={formData.facebookUsername}
                onChange={handleInputChange}
                placeholder="Facebook Username"
                className="w-full px-6 py-4 pl-12 border-2 border-gray-200 rounded-xl text-lg text-gray-500 focus:outline-none focus:border-[#4F46E5] transition bg-gray-50"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
            </div>

            <div className="relative">
              <input
                type="text"
                name="tiktokUsername"
                value={formData.tiktokUsername}
                onChange={handleInputChange}
                placeholder="TikTok Username"
                className="w-full px-6 py-4 pl-12 border-2 border-gray-200 rounded-xl text-lg text-gray-500 focus:outline-none focus:border-[#4F46E5] transition bg-gray-50"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                </svg>
              </div>
            </div>

            <div className="relative">
              <input
                type="text"
                name="linkedinUsername"
                value={formData.linkedinUsername}
                onChange={handleInputChange}
                placeholder="LinkedIn Username"
                className="w-full px-6 py-4 pl-12 border-2 border-gray-200 rounded-xl text-lg text-gray-500 focus:outline-none focus:border-[#4F46E5] transition bg-gray-50"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
            </div>

            <div className="relative">
              <input
                type="text"
                name="youtubeUsername"
                value={formData.youtubeUsername}
                onChange={handleInputChange}
                placeholder="YouTube Username"
                className="w-full px-6 py-4 pl-12 border-2 border-gray-200 rounded-xl text-lg text-gray-500 focus:outline-none focus:border-[#4F46E5] transition bg-gray-50"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </div>
            </div>

            <button
              onClick={() => alert('Inscription terminée !')}
              className="w-full bg-[#4F46E5] text-white py-4 rounded-xl text-lg font-semibold hover:bg-[#4338CA] transition mt-6"
            >
              Suivante
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default InfluencerRegistration;