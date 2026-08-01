'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { z } from 'zod';

// Zod Schema for validation
const applySchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().min(1, 'Email is required').email('Please enter a valid email'),
  phone: z.string().min(1, 'Phone number is required'),
  resume: z.instanceof(File, { message: 'Resume is required' }),
  hearAbout: z.string().min(1, 'Please select how you heard about us'),
  agree: z.boolean().refine((val) => val === true, 'You must agree to the terms'),
  newsletter: z.boolean().optional(),
});

type ApplyFormData = z.infer<typeof applySchema>;

const Apply = () => {
  const [formData, setFormData] = useState<Partial<ApplyFormData>>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    hearAbout: '',
    agree: false,
    newsletter: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });

    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({
        ...formData,
        resume: e.target.files[0],
      });
      if (errors.resume) {
        setErrors({ ...errors, resume: '' });
      }
    }
  };

  const validateForm = () => {
    try {
      applySchema.parse(formData);
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};

        setErrors(newErrors);
      }
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const submitData = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          submitData.append(key, value as string | Blob);
        }
      });

      await new Promise((resolve) => setTimeout(resolve, 1500));

      setSubmitSuccess(true);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        hearAbout: '',
        agree: false,
        newsletter: false,
      });
      const fileInput = document.getElementById('resume-upload') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen bg-secondary py-20 md:py-30 lg:py-35">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Flex container with reversed order on mobile */}
        <div className="flex flex-col flex-wrap lg:flex-row gap-8 lg:gap-12 items-stretch max-w-7xl mx-auto">
          {/* Right Side - Image (Now first on mobile) */}
          <div className="lg:hidden w-full">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-64 sm:h-80 md:h-96">
              <Image
                src="/apply.png"
                alt="Apply Now - Beach Consulting"
                fill
                className="object-cover object-center"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                priority
              />
            </div>
          </div>

          {/* Left Side - Form */}
          <div className="w-full lg:flex-[1.2] bg-white/10 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-8 lg:p-10 border border-white/20 flex flex-col order-2 lg:order-1">
            <div className="mb-6 md:mb-8">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">
                Apply Now
              </h1>
              <p className="text-base md:text-lg text-white/90 font-medium">
                Start Your Journey with Beach Consulting
              </p>
              <p className="text-sm text-white/70 mt-2">
                Complete the form below to take the first step toward a fulfilling career
              </p>
            </div>

            {submitSuccess ? (
              <div className="bg-green-500/20 border border-green-400 rounded-lg p-6 text-center flex-1 flex flex-col items-center justify-center">
                <svg
                  className="w-14 h-14 md:w-16 md:h-16 text-green-400 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                  Application Submitted!
                </h3>
                <p className="text-white/80">Thank you for applying. We'll be in touch soon.</p>
                <button
                  onClick={() => setSubmitSuccess(false)}
                  className="mt-4 px-6 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5 flex-1 flex flex-col">
                {/* Name Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <label className="block text-sm font-medium text-white/90 mb-1">
                      First Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName || ''}
                      onChange={handleInputChange}
                      className={`w-full px-3 md:px-4 py-2 md:py-2.5 bg-white/10 border rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none transition text-sm md:text-base ${
                        errors.firstName ? 'border-red-400' : 'border-white/20'
                      }`}
                      placeholder="First Name"
                    />
                    {errors.firstName && (
                      <p className="text-red-400 text-xs mt-1">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/90 mb-1">
                      Last Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName || ''}
                      onChange={handleInputChange}
                      className={`w-full px-3 md:px-4 py-2 md:py-2.5 bg-white/10 border rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none transition text-sm md:text-base ${
                        errors.lastName ? 'border-red-400' : 'border-white/20'
                      }`}
                      placeholder="Last Name"
                    />
                    {errors.lastName && (
                      <p className="text-red-400 text-xs mt-1">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-white/90 mb-1">
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email || ''}
                    onChange={handleInputChange}
                    className={`w-full px-3 md:px-4 py-2 md:py-2.5 bg-white/10 border rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none transition text-sm md:text-base ${
                      errors.email ? 'border-red-400' : 'border-white/20'
                    }`}
                    placeholder="you@example.com"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-white/90 mb-1">
                    Phone <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone || ''}
                    onChange={handleInputChange}
                    className={`w-full px-3 md:px-4 py-2 md:py-2.5 bg-white/10 border rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none transition text-sm md:text-base ${
                      errors.phone ? 'border-red-400' : 'border-white/20'
                    }`}
                    placeholder="(555) 555-5555"
                  />
                  {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                </div>

                {/* Newsletter */}
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="newsletter"
                    checked={formData.newsletter || false}
                    onChange={handleInputChange}
                    className="w-4 h-4 bg-white/10 border-white/20 text-secondary focus:ring-white/50 rounded"
                  />
                  <label className="text-sm text-white/80">Sign up for news and updates</label>
                </div>

                {/* Resume Upload */}
                <div>
                  <label className="block text-sm font-medium text-white/90 mb-1">
                    Resume Upload <span className="text-red-400">*</span>
                  </label>
                  <div
                    className={`border-2 border-dashed rounded-lg p-3 md:p-4 text-center transition ${
                      errors.resume ? 'border-red-400' : 'border-white/30 hover:border-white/60'
                    }`}
                  >
                    <input
                      type="file"
                      name="resume"
                      onChange={handleFileChange}
                      className="hidden"
                      id="resume-upload"
                      accept=".pdf,.doc,.docx"
                    />
                    <label htmlFor="resume-upload" className="cursor-pointer block">
                      <div className="text-white/80">
                        {formData.resume ? (
                          <p className="text-white font-medium text-sm md:text-base truncate">
                            {formData.resume.name}
                          </p>
                        ) : (
                          <>
                            <p className="text-sm">No file chosen</p>
                            <span className="inline-block mt-2 px-3 md:px-4 py-1.5 md:py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg text-sm transition">
                              Add a File
                            </span>
                          </>
                        )}
                      </div>
                    </label>
                  </div>
                  {errors.resume && <p className="text-red-400 text-xs mt-1">{errors.resume}</p>}
                </div>

                {/* How did you hear about us */}
                <div>
                  <label className="block text-sm font-medium text-white/90 mb-1">
                    How did you hear about us? <span className="text-red-400">*</span>
                  </label>
                  <select
                    name="hearAbout"
                    value={formData.hearAbout || ''}
                    onChange={handleInputChange}
                    className={`w-full px-3 md:px-4 py-2 md:py-2.5 bg-white/10 border rounded-lg text-white focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none transition appearance-none text-sm md:text-base ${
                      errors.hearAbout ? 'border-red-400' : 'border-white/20'
                    }`}
                  >
                    <option value="" className="text-gray-800">
                      Select an option
                    </option>
                    <option value="LinkedIn" className="text-gray-800">
                      LinkedIn
                    </option>
                    <option value="Indeed" className="text-gray-800">
                      Indeed
                    </option>
                    <option value="Glassdoor" className="text-gray-800">
                      Glassdoor
                    </option>
                    <option value="Friend" className="text-gray-800">
                      Friend/Colleague
                    </option>
                    <option value="Job Fair" className="text-gray-800">
                      Job Fair
                    </option>
                    <option value="Other" className="text-gray-800">
                      Other
                    </option>
                  </select>
                  {errors.hearAbout && (
                    <p className="text-red-400 text-xs mt-1">{errors.hearAbout}</p>
                  )}
                </div>

                {/* Legal Consent */}
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      name="agree"
                      checked={formData.agree || false}
                      onChange={handleInputChange}
                      className="w-4 h-4 bg-white/10 border-white/20 text-secondary focus:ring-white/50 rounded mt-1 shrink-0"
                    />
                    <label className="text-sm text-white/80">
                      Legal Consent <span className="text-red-400">*</span>
                      <br />
                      <span className="text-xs text-white/60">
                        By submitting contact information on this website, you are consenting to
                        receive calls, SMS, and emails from Beach Consulting LLC. You certify that
                        you are the owner of the contact information provided.
                      </span>
                    </label>
                  </div>
                  {errors.agree && <p className="text-red-400 text-xs">{errors.agree}</p>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 md:py-3.5 bg-white text-secondary hover:bg-white/90 font-semibold rounded-lg transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed mt-2 md:mt-auto text-sm md:text-base"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin h-4 w-4 md:h-5 md:w-5 text-secondary"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Submitting...
                    </span>
                  ) : (
                    'Submit'
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Side - Image (Desktop version - hidden on mobile) */}
          <div className="hidden lg:block lg:w-120 xl:w-135 2xl:w-150 shrink-0 order-2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-125 md:h-137.5 lg:h-150 xl:h-162.5">
              <Image
                src="/apply.png"
                alt="Apply Now - Beach Consulting"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 480px, (max-width: 1536px) 540px, 600px"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Apply;
