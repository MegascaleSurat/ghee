import React from 'react';
import { Truck, MapPin, Clock, DollarSign, Package, Search, Bell, AlertCircle, Mail, Phone } from 'lucide-react';

export default function ShippingPolicy() {
  return (
    <div className=" pt-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="text-center  pb-6 ">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-amber-900 leading-snug ">Shipping Policy</h1>
            {/* <p className  ="text-base sm:text-lg text-amber-800 leading-snug max-w-xl mx-auto">Effective Date: 01/03/2024</p> */}
          </div>

          <div className="bg-[#faebd75c] border-l-4 border-amber-600 p-6 rounded-r-lg">
            <h2 className="text-3xl  font-bold text-amber-900 leading-snug mb-1 ">OVERVIEW</h2>
            <p className="text-base sm:text-lg text-amber-900 leading-snug max-w-xlmd:mx-0">
              Thank you for choosing Gir Cow Ghee for your spiritual and wellness needs. Our Shipping Policy outlines
              the details of how we handle shipping and delivery of our products. Please read this policy carefully to
              understand our procedures.
            </p>
          </div>
        </div>

        {/* Shipping Destinations */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <MapPin className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug">Shipping Destinations</h2>
          </div>
          <p className="text-amber-600 leading-relaxed">
            Gir Cow Ghee currently offers shipping within India. We are committed to providing reliable and efficient
            shipping services to our valued customers across the country.
          </p>
        </div>

        {/* Processing Time */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <Clock className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug">Processing Time</h2>
          </div>
          <p className="text-amber-600 leading-relaxed">
            Orders are typically processed within 1-2 business days from the date of purchase. Our processing time may
            vary during peak seasons, promotions, or holidays.
          </p>
        </div>

        {/* Shipping Methods */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <Truck className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug">Shipping Methods</h2>
          </div>
          <p className="text-amber-600 leading-relaxed">
            We partner with trusted logistics providers to ensure the safe and timely delivery of your orders. The shipping
            methods available will be displayed during the checkout process, allowing you to choose the option that best
            suits your needs.
          </p>
        </div>

        {/* Shipping Charges */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <DollarSign className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug">Shipping Charges</h2>
          </div>
          <p className="text-amber-600 leading-relaxed">
            Shipping charges are calculated based on the weight of the products, the shipping destination, and the selected
            shipping method. The total shipping cost will be displayed at the checkout before you complete your purchase.
          </p>
        </div>

        {/* Estimated Delivery Time */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <Package className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug">Estimated Delivery Time</h2>
          </div>
          <div className="">
            <p className="text-amber-600 leading-relaxed ">
              The estimated delivery time depends on your location and the selected shipping method. Typically, orders are
              delivered within <span className="font-semibold text-amber-900">5-10 business days</span> after processing.
            </p>
            <p className="text-amber-600 leading-relaxed">
              Please note that delivery times may be affected by external factors, such as weather conditions or unforeseen
              logistics issues.
            </p>
          </div>
        </div>

        {/* Order Tracking */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <Search className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug">Order Tracking</h2>
          </div>
          <p className="text-amber-600 leading-relaxed ">
            Once your order is shipped, you will receive a confirmation email containing a tracking number and a link to
            track your order's delivery status.
          </p>
          <p className="text-amber-600 leading-relaxed">
            You can also track your order through the "Order History" section in your Gir Cow Ghee account.
          </p>
        </div>

        {/* Delivery Attempts */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl  font-bold text-amber-900 leading-snug mb-4">Delivery Attempts</h2>
          <p className="text-amber-600 leading-relaxed">
            Our shipping partners will make reasonable attempts to deliver your order to the provided shipping address.
            If you are unavailable at the time of delivery, the courier may leave a notification or contact you to
            reschedule the delivery.
          </p>
        </div>

        {/* Shipping Updates */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <Bell className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug">Shipping Updates</h2>
          </div>
          <p className="text-amber-600 leading-relaxed mb-3">
            Gir Cow Ghee is committed to keeping you informed about the status of your order. We will provide regular
            updates via email, including:
          </p>
          <ul className="space-y-2 ml-6">
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Order confirmation</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Shipment notification</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Any relevant tracking information</span>
            </li>
          </ul>
        </div>

        {/* Shipping Restrictions */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <AlertCircle className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug">Shipping Restrictions</h2>
          </div>
          <p className="text-amber-600 leading-relaxed">
            Please note that there are certain locations where we may be unable to deliver due to legal or logistical
            restrictions. If your location falls into such a category, we will notify you promptly, and a refund will
            be processed.
          </p>
        </div>

        {/* Changes to Shipping Policy */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl  font-bold text-amber-900 leading-snug mb-4">Changes to Shipping Policy</h2>
          <p className="text-amber-600 leading-relaxed mb-6">
            Gir Cow Ghee reserves the right to modify this Shipping Policy. Any changes will be effective immediately
            upon posting on the website.
          </p>
          <div className="border-t border-gray-200 pt-6 text-center">
            <p className="text-amber-600 italic text-lg">
              "Thank you for choosing Gir Cow Ghee. We strive to provide you with an exceptional shopping experience,
              including reliable and timely deliveries."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}