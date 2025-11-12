import React from 'react';
import { Package, Clock, Truck, CreditCard, AlertCircle, Mail, Phone } from 'lucide-react';

export default function ReturnPolicy() {
  return (
    <div className=" bg-[#fffcfa] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="text-center pb-6  ">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-amber-900 leading-snug">Return Policy</h1>
            {/* <p className="text-gray-500 italic">Effective Date: 01/02/2024</p> */}
          </div>

          <div className="bg-[#faebd75c] border-l-4 border-amber-600 p-6 rounded-r-lg">
            <h2 className="text-3xl  font-bold text-amber-900 leading-snug mb-1 ">OVERVIEW</h2>
            <p className="text-base sm:text-lg text-amber-900 leading-snug max-w-xlmd:mx-0">
              At Gir Cow Ghee, we value our customers and aim to ensure your satisfaction with every purchase.
              If for any reason you are not completely satisfied with your purchase, we offer a straightforward return
              policy to make the process as simple as possible. Please carefully review the following guidelines regarding returns.
            </p>
          </div>
        </div>

        {/* Eligibility Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <Package className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug">Eligibility for Returns</h2>
          </div>
          <p className="text-amber-700 mb-4">To qualify for a return, please ensure the following conditions are met:</p>
          <ul className="space-y-3 ml-6">
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>The item must be in its original packaging.</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>The item must be unused and in the same condition as received.</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>You must initiate the return process within 1 day from the date of delivery.</span>
            </li>
          </ul>
        </div>

        {/* Non-Returnable Items */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <AlertCircle className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug">Non-Returnable Items</h2>
          </div>
          <p className="text-amber-700 mb-4">Certain items are not eligible for return. These include:</p>
          <ul className="space-y-3 ml-6">
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Items marked as final sale or clearance.</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Customized or personalized items.</span>
            </li>
            <li className="text-amber-600 flex items-start">
              <span className="text-amber-900 mr-2">•</span>
              <span>Items damaged due to misuse, accidents, or neglect.</span>
            </li>
          </ul>
        </div>

        {/* Return Process */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <Clock className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug">Return Process</h2>
          </div>
          <p className="text-amber-700 ">To start a return, please follow these steps:</p>
          <div className="p-6 pt-2 rounded-r-lg">
            <ol className="space-y-2  ">
              <li className="text-amber-600">
                <span className="font-semibold text-amber-900">Step 1:</span> Contact our customer support team at
                <a href="mailto:gircowghee@storeview.in" className="text-amber-900 hover:underline ml-1">gircowghee@storeview.in</a> to inform us of your intention to return.
              </li>
              <li className="text-amber-600">
                <span className="font-semibold text-amber-900">Step 2:</span> Provide your order number, details of the item(s) you wish to return, and the reason for the return.
              </li>
              <li className="text-amber-600">
                <span className="font-semibold text-amber-900">Step 3:</span> Our customer support team will guide you through the return process and issue a return authorization if your return is eligible.
              </li>
            </ol>
          </div>
        </div>

        {/* Return Shipping */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <Truck className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug">Return Shipping</h2>
          </div>
          <p className="text-amber-600 leading-relaxed">
            Customers are responsible for the cost of return shipping unless the return is due to an error on our part
            or a defective product. For your protection, we recommend using a trackable shipping service when returning items.
          </p>
        </div>

        {/* Refund Process */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center mb-4">
            <CreditCard className="text-amber-900 mr-3" size={28} />
            <h2 className="text-2xl  font-bold text-amber-900 leading-snug">Refund Process</h2>
          </div>
          <p className="text-amber-700 mb-4 leading-relaxed">
            Once we receive the returned item and confirm its eligibility, we will process your refund.
            Refunds will be issued to the original payment method used for the purchase.
          </p>
          <div className=" p-6 pt-0 rounded-r-lg text-amber-600">
            <span className="text-amber-900 font-semibold mr-1">Refund Timeframe:</span>
            Please allow up to 7 business days for the refund to be processed and reflected in your account.
            The exact timeframe may vary depending on your payment provider.
          </div>
        </div>

        {/* Damaged or Defective Items */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl  font-bold text-amber-900 leading-snug mb-4">Damaged or Defective Items</h2>
          <p className="text-amber-600 leading-relaxed">
            If you receive a damaged or defective item, please contact our customer support team immediately for assistance.
            We will arrange for a replacement or issue a refund, depending on the circumstances.
          </p>
        </div>

        {/* Exchange Policy */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl  font-bold text-amber-900 leading-snug mb-4">Exchange Policy</h2>
          <p className="text-amber-600 leading-relaxed">
            Currently, Gir Cow Ghee does not offer exchanges. If you require a different item, color, or size,
            please initiate a return for the unwanted item and place a new order for the desired item.
          </p>
        </div>



        {/* Changes to Policy */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl  font-bold text-amber-900 leading-snug mb-4">Changes to Return Policy</h2>
          <p className="text-amber-600 leading-relaxed mb-6">
            Gir Cow Ghee reserves the right to update or modify this Return Policy as needed.
            Any changes will be effective immediately upon posting on our website.
          </p>
          <div className="border-t border-gray-200 pt-6 text-center">
            <p className="text-amber-700 italic">
              Thank you for choosing Gir Cow Ghee. We appreciate your business and strive to provide a hassle-free shopping experience for all our customers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}