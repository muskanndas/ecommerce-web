import Navbar from '../components/Navbar';

const sampleEmis = [
  {
    id: "EMI-001",
    product: "Wireless Headphones",
    amount: 299.99,
    tenure: "12 months",
    monthlyPayment: 25.00,
    nextDue: "2024-02-15",
    status: "Active"
  },
  {
    id: "EMI-002",
    product: "Smart Watch",
    amount: 199.99,
    tenure: "6 months",
    monthlyPayment: 33.33,
    nextDue: "2024-02-10",
    status: "Active"
  },
  {
    id: "EMI-003",
    product: "Gaming Mouse",
    amount: 89.99,
    tenure: "3 months",
    monthlyPayment: 30.00,
    nextDue: "2024-02-05",
    status: "Completed"
  },
];

export default function EmiDashboard() {
  const totalDue = sampleEmis.reduce((sum, emi) => emi.status === 'Active' ? sum + emi.monthlyPayment : sum, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="px-10 py-8">
        <h2 className="text-2xl font-bold mb-6">EMI Dashboard</h2>
        
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Active EMIs</h3>
            <p className="text-3xl font-bold text-[#003161]">{sampleEmis.filter(emi => emi.status === 'Active').length}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Due</h3>
            <p className="text-3xl font-bold text-green-600">${totalDue.toFixed(2)}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Upcoming Payments</h3>
            <p className="text-3xl font-bold text-yellow-600">{sampleEmis.filter(emi => emi.status === 'Active').length}</p>
          </div>
        </div>

        {/* EMI List */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">EMI ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tenure</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Monthly</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Next Due</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sampleEmis.map((emi) => (
                <tr key={emi.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{emi.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{emi.product}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${emi.amount.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{emi.tenure}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${emi.monthlyPayment.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{emi.nextDue}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      emi.status === 'Active' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {emi.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
