import React, { useState } from 'react';
import { Filter, Grid, List } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import PropertyCard from '../components/PropertyCard';

interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  image_url: string;
  category: 'rent' | 'sale' | 'project';
  type: string;
}

const Catalog: React.FC = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Static properties data
  const properties: Property[] = [
    {
      id: 1,
      title: 'Modern Apartment Downtown',
      description: 'Beautiful modern apartment',
      price: 350000,
      location: 'Tbilisi Center',
      bedrooms: 2,
      bathrooms: 2,
      area: 850,
      image_url: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      category: 'sale',
      type: 'apartment',
    },
    {
      id: 2,
      title: 'Luxury Villa with Pool',
      description: 'Spacious villa with pool',
      price: 750000,
      location: 'Vake District',
      bedrooms: 4,
      bathrooms: 3,
      area: 2200,
      image_url: 'https://images.pexels.com/photos/1974596/pexels-photo-1974596.jpeg',
      category: 'sale',
      type: 'villa',
    },
    {
      id: 3,
      title: 'Cozy Family House',
      description: 'Perfect for families',
      price: 280000,
      location: 'Saburtalo',
      bedrooms: 3,
      bathrooms: 2,
      area: 1200,
      image_url: 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg',
      category: 'sale',
      type: 'house',
    },
    {
      id: 4,
      title: 'Studio for Rent',
      description: 'Modern studio apartment',
      price: 1200,
      location: 'Vera',
      bedrooms: 1,
      bathrooms: 1,
      area: 450,
      image_url: 'https://images.pexels.com/photos/2121120/pexels-photo-2121120.jpeg',
      category: 'rent',
      type: 'apartment',
    },
  ];

  const filteredProperties = filter === 'all' 
    ? properties 
    : properties.filter(property => property.category === filter);

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('catalog')}
          </h1>
          <p className="text-lg text-gray-600">
            Discover your perfect property from our extensive collection
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <Filter className="h-5 w-5 text-gray-600" />
              <div className="flex space-x-2">
                {[
                  { key: 'all', label: 'All Properties' },
                  { key: 'sale', label: t('buy') },
                  { key: 'rent', label: t('rent') },
                  { key: 'project', label: t('projects') },
                ].map((filterOption) => (
                  <button
                    key={filterOption.key}
                    onClick={() => setFilter(filterOption.key)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                      filter === filterOption.key
                        ? 'bg-blue-700 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-blue-50'
                    }`}
                  >
                    {filterOption.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${
                  viewMode === 'grid' ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${
                  viewMode === 'list' ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        {filteredProperties.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <Filter className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Properties Found</h3>
            <p className="text-gray-600">Try adjusting your filters or check back later for new listings.</p>
          </div>
        ) : (
          <div className={`grid gap-8 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1'
          }`}>
            {filteredProperties.map((property) => (
              <div key={property.id}>
                <PropertyCard
                  id={property.id}
                  title={property.title}
                  price={property.price}
                  location={property.location}
                  bedrooms={property.bedrooms}
                  bathrooms={property.bathrooms}
                  area={property.area}
                  image={property.image_url}
                  isForRent={property.category === 'rent'}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;