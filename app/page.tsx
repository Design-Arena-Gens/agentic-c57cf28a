'use client';

import { useState } from 'react';
import { Download, Search, Trash2, MapPin } from 'lucide-react';
import * as XLSX from 'xlsx';

interface BusinessData {
  id: string;
  name: string;
  phone: string;
  address: string;
  rating: string;
  category: string;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [businesses, setBusinesses] = useState<BusinessData[]>([]);
  const [loading, setLoading] = useState(false);

  const generateMockData = (query: string, loc: string): BusinessData[] => {
    const categories = ['Restaurant', 'Cafe', 'Store', 'Service', 'Office'];
    const mockData: BusinessData[] = [];

    for (let i = 1; i <= 20; i++) {
      mockData.push({
        id: `${Date.now()}-${i}`,
        name: `${query} Business ${i}`,
        phone: `+1 (555) ${Math.floor(100 + Math.random() * 900)}-${Math.floor(1000 + Math.random() * 9000)}`,
        address: `${Math.floor(100 + Math.random() * 9900)} Main St, ${loc || 'City'}, State ${Math.floor(10000 + Math.random() * 90000)}`,
        rating: (3.5 + Math.random() * 1.5).toFixed(1),
        category: categories[Math.floor(Math.random() * categories.length)]
      });
    }

    return mockData;
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      alert('Please enter a search query');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const mockResults = generateMockData(searchQuery, location);
      setBusinesses(mockResults);
      setLoading(false);
    }, 1500);
  };

  const handleExportToExcel = () => {
    if (businesses.length === 0) {
      alert('No data to export');
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(
      businesses.map(b => ({
        'Business Name': b.name,
        'Phone Number': b.phone,
        'Address': b.address,
        'Rating': b.rating,
        'Category': b.category
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Businesses');

    const fileName = `google_maps_data_${Date.now()}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  };

  const handleClearData = () => {
    setBusinesses([]);
    setSearchQuery('');
    setLocation('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <MapPin className="w-12 h-12 text-indigo-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-800">Google Maps Data Extractor</h1>
          </div>
          <p className="text-gray-600">Extract business information and export to Excel</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Query (e.g., "Restaurant", "Coffee Shop")
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter business type..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location (Optional)
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter city or address..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleSearch}
              disabled={loading}
              className="flex items-center px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
            >
              <Search className="w-4 h-4 mr-2" />
              {loading ? 'Searching...' : 'Search'}
            </button>

            <button
              onClick={handleExportToExcel}
              disabled={businesses.length === 0}
              className="flex items-center px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors"
            >
              <Download className="w-4 h-4 mr-2" />
              Export to Excel
            </button>

            <button
              onClick={handleClearData}
              disabled={businesses.length === 0}
              className="flex items-center px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400 transition-colors"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear Data
            </button>
          </div>

          {businesses.length > 0 && (
            <div className="mt-4 text-sm text-gray-600">
              Found {businesses.length} businesses
            </div>
          )}
        </div>

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            <p className="mt-4 text-gray-600">Extracting data...</p>
          </div>
        )}

        {!loading && businesses.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Business Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Phone Number
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Address
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Rating
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Category
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {businesses.map((business) => (
                    <tr key={business.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {business.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {business.phone}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {business.address}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        ⭐ {business.rating}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {business.category}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {!loading && businesses.length === 0 && (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Data Yet</h3>
            <p className="text-gray-500">Enter a search query and click "Search" to extract business data</p>
          </div>
        )}

        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            <strong>Note:</strong> This is a demo application that generates sample data.
            In a production environment, this would integrate with Google Maps API to extract real business data.
            Due to Google Maps API terms of service, actual data extraction requires proper API keys and compliance with their usage policies.
          </p>
        </div>
      </div>
    </div>
  );
}
