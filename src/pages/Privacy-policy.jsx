import React from 'react';
import { Shield, User, Database, Lock, FileText, Eye, Mail, Scale } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#fffcfa] py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="text-center  pb-6 ">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-amber-900 leading-snug">Privacy Policy</h1>
            {/* <p className="text-gray-500 italic">Effective Date: 01/03/2024</p> */}
            <p className="text-base sm:text-lg text-amber-800 leading-snug  mx-auto pt-3 ">
              We are committed to safeguarding your privacy and ensuring that your information is handled responsibly
              and in compliance with applicable laws.
            </p>
          </div>

          <div className="bg-[#faebd75c] border-l-4 border-amber-600 p-6 rounded-r-lg">
            <h2 className="text-3xl  font-bold text-amber-900 leading-snug mb-1 ">OVERVIEW</h2>
            <p className="text-base sm:text-lg text-amber-900 leading-snug max-w-xlmd:mx-0">
              Welcome to Gir Cow Ghee, your online destination for divine offerings and spiritual fulfillment.
              This Privacy Policy outlines how we handle your personal information on our website,
              <a href="https://bhagvatprasadam.com/" className="text-amber-600 hover:underline mx-1">https://bhagvatprasadam.com/</a>.
            </p>
          </div>
        </div>

        {/* Information We Collect */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <Database className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl font-bold text-amber-900 leading-snug ">Information We Collect</h2>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold text-amber-700 leading-snug mb-3">A. Personal Information:</h3>
            <ul className="space-y-3 ml-6">
              <li className="text-amber-600 flex items-start">
                <span className="text-amber-900 mr-2">•</span>
                <span>Your name</span>
              </li>
              <li className="text-amber-600 flex items-start">
                <span className="text-amber-900 mr-2">•</span>
                <span>Contact details (email address, phone number)</span>
              </li>
              <li className="text-amber-600 flex items-start">
                <span className="text-amber-900 mr-2">•</span>
                <span>Billing and shipping addresses</span>
              </li>
              <li className="text-amber-600 flex items-start">
                <span className="text-amber-900 mr-2">•</span>
                <span>Payment information</span>
              </li>
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold text-amber-700 leading-snug mb-3">B. Transaction Details:</h3>
            <ul className="space-y-3 ml-6">
              <li className="text-amber-600 flex items-start">
                <span className="text-amber-900 mr-2">•</span>
                <span>Order history</span>
              </li>
              <li className="text-amber-600 flex items-start">
                <span className="text-amber-900 mr-2">•</span>
                <span>Payment records</span>
              </li>
              <li className="text-amber-600 flex items-start">
                <span className="text-amber-900 mr-2">•</span>
                <span>Invoices and receipts</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-amber-700 leading-snug mb-3">C. Device and Usage Information:</h3>
            <ul className="space-y-3 ml-6">
              <li className="text-amber-600 flex items-start">
                <span className="text-amber-900 mr-2">•</span>
                <span>IP address</span>
              </li>
              <li className="text-amber-600 flex items-start">
                <span className="text-amber-900 mr-2">•</span>
                <span>Browser type</span>
              </li>
              <li className="text-amber-600 flex items-start">
                <span className="text-amber-900 mr-2">•</span>
                <span>Operating system</span>
              </li>
              <li className="text-amber-600 flex items-start">
                <span className="text-amber-900 mr-2">•</span>
                <span>Site interactions (collected through cookies and similar technologies)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* How We Collect Information */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <FileText className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug ">How We Collect Information</h2>
          </div>
          <p className="text-amber-700 mb-4">We collect information when you:</p>
          <ul className="space-y-3 ml-6">
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Create an account</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Make a purchase</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Contact customer support</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Interact with the website</span>
            </li>
          </ul>
        </div>

        {/* Purpose of Collection */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <Eye className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug ">Purpose of Collection</h2>
          </div>
          <p className="text-amber-700 mb-4">We collect information for:</p>
          <ul className="space-y-3 ml-6">
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Efficient order processing and fulfillment</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Providing excellent customer support</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Communicating important updates and promotions</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Analyzing site usage to optimize user experience</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Complying with legal obligations</span>
            </li>
          </ul>
        </div>

        {/* Sharing of Personal Information */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <Shield className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug ">Sharing of Personal Information</h2>
          </div>
          <p className="text-amber-700 mb-4">We may share Personal Information with:</p>
          <ul className="space-y-3 ml-6">
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Service providers (e.g., payment processors, shipping companies) to facilitate order fulfillment</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Legal authorities when required by applicable laws</span>
            </li>
          </ul>
        </div>

        {/* Security Measures */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <Lock className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug ">Security Measures</h2>
          </div>
          <p className="text-amber-600 leading-relaxed">
            We implement industry-standard security measures to protect your Personal Information from unauthorized
            access, disclosure, alteration, and destruction.
          </p>
        </div>

        {/* Retention of Personal Information */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl  font-bold text-amber-900 leading-snug ">Retention of Personal Information</h2>
          <p className="text-amber-600 leading-relaxed">
            We retain your information for as long as necessary to fulfill the purposes outlined in this policy,
            unless a longer retention period is required or permitted by law.
          </p>
        </div>

        {/* User Rights */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <User className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug ">User Rights</h2>
          </div>
          <p className="text-amber-700 mb-4">As a user, you have the right to:</p>
          <ul className="space-y-3 ml-6">
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Access your Personal Information</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Correct inaccuracies in your information</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Withdraw consent for certain data processing</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Request the erasure of your Personal Information</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Object to the processing of your information</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Obtain the portability of your data to another service</span>
            </li>
          </ul>
        </div>

        {/* Consent */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl  font-bold text-amber-900 leading-snug ">Consent</h2>
          <p className="text-amber-600 leading-relaxed">
            By using <a href="https://bhagvatprasadam.com/" className="text-amber-900 hover:underline">https://bhagvatprasadam.com/</a>,
            you consent to the collection and use of your Personal Information as outlined in this Privacy Policy.
          </p>
        </div>

        {/* Changes to Privacy Policy */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl  font-bold text-amber-900 leading-snug ">Changes to Privacy Policy</h2>
          <p className="text-amber-600 leading-relaxed">
            We reserve the right to modify this Privacy Policy. Any changes will be effective immediately upon
            posting on the website.
          </p>
        </div>

        {/* Governing Law */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <Scale className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug mb-4">Governing Law</h2>
          </div>
          <p className="text-amber-600 leading-relaxed">
            This Privacy Policy is governed by and construed in accordance with the laws of Rajpipla, Narmada, Gujarat.
            Any disputes arising from or in connection with this Privacy Policy shall be subject to the exclusive
            jurisdiction of the courts in Rajpipla, Narmada, Gujarat.
          </p>
        </div>

        {/* Footer Message */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center">
            <p className="text-amber-600 italic text-lg">
              "Thank you for entrusting Gir Cow Ghee with your information. Your privacy is important to us.""
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}