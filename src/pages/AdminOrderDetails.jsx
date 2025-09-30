import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getOrderById, updateOrderStatus, cancelOrder } from '../services/orderApi';

export default function AdminOrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchOrderDetails();
  }, [id]);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      // TODO: Connect to API endpoint for getting order details
      // const response = await getOrderById(id);
      // setOrder(response.data);

      // For now, using sample data
      const sampleOrder = {
        id: parseInt(id),
        user: {
          id: 1,
          name: "John Doe",
          email: "john.doe@example.com"
        },
        date: "2024-01-15",
        status: "Pending",
        total: 499.98,
        items: [
          {
            id: 1,
            product: {
              id: 1,
              name: "Wireless Headphones",
              price: 299.99,
              image: "/images/headphones.jpg"
            },
            quantity: 1,
            price: 299.99
          },
          {
            id: 2,
            product: {
              id: 2,
              name: "Smart Watch",
              price: 199.99,
              image: "/images/smartwatch.jpg"
            },
            quantity: 1,
            price: 199.99
          }
        ]
      };
      setOrder(sampleOrder);
    } catch (err) {
      setError('Failed to fetch order details');
      console.error('Error fetching order details:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    if (!order) return;

    try {
      setUpdating(true);
      // TODO: Connect to API endpoint for updating order status
      // await updateOrderStatus(order.id, { status: newStatus });
      console.log('Updating order status:', order.id, newStatus);

      // For now, just update local state
      setOrder(prev => ({ ...prev, status: newStatus }));
      alert(`Order status updated to ${newStatus} (placeholder)`);
    } catch (err) {
      console.error('Error updating order status:', err);
      alert('Failed to update order status');
    } finally {
      setUpdating(false);
    }
  };

  const handleCancelOrder = async () => {
    if (!order) return;

    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        setUpdating(true);
        // TODO: Connect to API endpoint for cancelling order
        // await cancelOrder(order.id);
        console.log('Cancelling order:', order.id);

        // For now, just update local state
        setOrder(prev => ({ ...prev, status: 'Cancelled' }));
        alert('Order cancelled successfully (placeholder)');
      } catch (err) {
        console.error('Error cancelling order:', err);
        alert('Failed to cancel order');
      } finally {
        setUpdating(false);
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg">{error || 'Order not found'}</p>
          <Link
            to="/admin/orders"
            className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Order Details - #{order.id}</h1>
            <Link
              to="/admin/orders"
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
              Back to Orders
            </Link>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Order Summary */}
            <div className="lg:col-span-2">
              <div className="bg-white shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Order Summary</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Order Date</dt>
                      <dd className="mt-1 text-sm text-gray-900">{order.date}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Status</dt>
                      <dd className="mt-1">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Customer</dt>
                      <dd className="mt-1 text-sm text-gray-900">{order.user.name}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Email</dt>
                      <dd className="mt-1 text-sm text-gray-900">{order.user.email}</dd>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="text-md font-medium text-gray-900 mb-4">Order Items</h4>
                    <div className="space-y-4">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center space-x-4">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="h-16 w-16 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h5 className="text-sm font-medium text-gray-900">{item.product.name}</h5>
                            <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                            <p className="text-sm text-gray-500">Price: ${item.price.toFixed(2)}</p>
                          </div>
                          <div className="text-sm font-medium text-gray-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <div className="flex justify-between text-lg font-medium">
                      <span>Total</span>
                      <span>${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div>
              <div className="bg-white shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Actions</h3>

                  <div className="space-y-3">
                    {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
                      <>
                        {order.status === 'Pending' && (
                          <button
                            onClick={() => handleStatusUpdate('Shipped')}
                            disabled={updating}
                            className="w-full bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
                          >
                            {updating ? 'Updating...' : 'Mark as Shipped'}
                          </button>
                        )}

                        {order.status === 'Shipped' && (
                          <button
                            onClick={() => handleStatusUpdate('Delivered')}
                            disabled={updating}
                            className="w-full bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700 disabled:opacity-50"
                          >
                            {updating ? 'Updating...' : 'Mark as Delivered'}
                          </button>
                        )}
                      </>
                    )}

                    {order.status !== 'Cancelled' && order.status !== 'Delivered' && (
                      <button
                        onClick={handleCancelOrder}
                        disabled={updating}
                        className="w-full bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 disabled:opacity-50"
                      >
                        {updating ? 'Cancelling...' : 'Cancel Order'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
