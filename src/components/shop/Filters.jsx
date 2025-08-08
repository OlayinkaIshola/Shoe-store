import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ChevronDown, ChevronUp, X, Filter } from 'lucide-react'
import { setFilters, clearFilters } from '../../store/slices/productsSlice'

const Filters = ({ isOpen, onToggle }) => {
  const dispatch = useDispatch()
  const { filters } = useSelector((state) => state.products)
  
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    size: false,
    color: false,
    brand: false,
    gender: true
  })

  const categories = ['Sneakers', 'Heels', 'Flats', 'Dress Shoes', 'Boots']
  const sizes = ['5', '6', '7', '8', '9', '10', '11', '12', '13']
  const colors = ['Black', 'White', 'Brown', 'Blue', 'Red', 'Green', 'Gray', 'Gold', 'Cream', 'Pink', 'Orange']
  const brands = ['SportStyle', 'BNG Sports', 'ElegantStep', 'ClassicMen', 'ColorPop', 'GlamourWalk', 'SkyWalk', 'LuxuryStep']
  const genders = ['Men', 'Women', 'Unisex', 'Kids']

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const handleFilterChange = (filterType, value) => {
    if (filterType === 'priceRange') {
      dispatch(setFilters({ [filterType]: value }))
    } else if (Array.isArray(filters[filterType])) {
      const currentValues = filters[filterType] || []
      const newValues = currentValues.includes(value)
        ? currentValues.filter(v => v !== value)
        : [...currentValues, value]
      dispatch(setFilters({ [filterType]: newValues }))
    } else {
      dispatch(setFilters({ [filterType]: value }))
    }
  }

  const handleClearFilters = () => {
    dispatch(clearFilters())
  }

  const hasActiveFilters = () => {
    return filters.category || 
           filters.priceRange[0] > 0 || filters.priceRange[1] < 1000 ||
           filters.sizes.length > 0 ||
           filters.colors.length > 0 ||
           filters.brands.length > 0 ||
           filters.gender
  }

  const FilterSection = ({ title, isExpanded, onToggle, children }) => (
    <div className="border-b border-gray-200 pb-4 mb-4">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left font-medium text-gray-800 hover:text-primary-500 transition-colors"
      >
        {title}
        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      {isExpanded && <div className="mt-3">{children}</div>}
    </div>
  )

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <button
          onClick={onToggle}
          className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors"
        >
          <Filter size={20} />
          Filters
          {hasActiveFilters() && (
            <span className="bg-primary-500 text-white text-xs px-2 py-1 rounded-full">
              Active
            </span>
          )}
        </button>
      </div>

      {/* Filters Panel */}
      <div className={`lg:block ${isOpen ? 'block' : 'hidden'} bg-white lg:bg-transparent border lg:border-0 rounded-lg lg:rounded-none p-4 lg:p-0`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <Filter size={20} />
            Filters
          </h3>
          {hasActiveFilters() && (
            <button
              onClick={handleClearFilters}
              className="text-sm text-primary-500 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300 flex items-center gap-1 bg-primary-50 dark:bg-primary-900 px-3 py-1 rounded-full transition-colors"
            >
              <X size={16} />
              Clear All
            </button>
          )}
        </div>

        {/* Category Filter */}
        <FilterSection
          title="Category"
          isExpanded={expandedSections.category}
          onToggle={() => toggleSection('category')}
        >
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="category"
                value=""
                checked={!filters.category}
                onChange={(e) => handleFilterChange('category', '')}
                className="mr-2 text-primary-500 focus:ring-primary-500"
              />
              All Categories
            </label>
            {categories.map(category => (
              <label key={category} className="flex items-center">
                <input
                  type="radio"
                  name="category"
                  value={category}
                  checked={filters.category === category}
                  onChange={(e) => handleFilterChange('category', category)}
                  className="mr-2 text-primary-500 focus:ring-primary-500"
                />
                {category}
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Price Range Filter */}
        <FilterSection
          title="Price Range"
          isExpanded={expandedSections.price}
          onToggle={() => toggleSection('price')}
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Min"
                value={filters.priceRange[0]}
                onChange={(e) => handleFilterChange('priceRange', [Number(e.target.value), filters.priceRange[1]])}
                className="w-20 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
              <span>-</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.priceRange[1]}
                onChange={(e) => handleFilterChange('priceRange', [filters.priceRange[0], Number(e.target.value)])}
                className="w-20 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
            </div>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="priceRange"
                  checked={filters.priceRange[0] === 0 && filters.priceRange[1] === 50}
                  onChange={() => handleFilterChange('priceRange', [0, 50])}
                  className="mr-2 text-primary-500 focus:ring-primary-500"
                />
                Under $50
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="priceRange"
                  checked={filters.priceRange[0] === 50 && filters.priceRange[1] === 100}
                  onChange={() => handleFilterChange('priceRange', [50, 100])}
                  className="mr-2 text-primary-500 focus:ring-primary-500"
                />
                $50 - $100
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="priceRange"
                  checked={filters.priceRange[0] === 100 && filters.priceRange[1] === 200}
                  onChange={() => handleFilterChange('priceRange', [100, 200])}
                  className="mr-2 text-primary-500 focus:ring-primary-500"
                />
                $100 - $200
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="priceRange"
                  checked={filters.priceRange[0] === 200 && filters.priceRange[1] === 1000}
                  onChange={() => handleFilterChange('priceRange', [200, 1000])}
                  className="mr-2 text-primary-500 focus:ring-primary-500"
                />
                Over $200
              </label>
            </div>
          </div>
        </FilterSection>

        {/* Gender Filter */}
        <FilterSection
          title="Gender"
          isExpanded={expandedSections.gender}
          onToggle={() => toggleSection('gender')}
        >
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="gender"
                value=""
                checked={!filters.gender}
                onChange={(e) => handleFilterChange('gender', '')}
                className="mr-2 text-primary-500 focus:ring-primary-500"
              />
              All
            </label>
            {genders.map(gender => (
              <label key={gender} className="flex items-center">
                <input
                  type="radio"
                  name="gender"
                  value={gender}
                  checked={filters.gender === gender}
                  onChange={(e) => handleFilterChange('gender', gender)}
                  className="mr-2 text-primary-500 focus:ring-primary-500"
                />
                {gender}
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Size Filter */}
        <FilterSection
          title="Size"
          isExpanded={expandedSections.size}
          onToggle={() => toggleSection('size')}
        >
          <div className="grid grid-cols-3 gap-2">
            {sizes.map(size => (
              <label key={size} className="flex items-center">
                <input
                  type="checkbox"
                  value={size}
                  checked={filters.sizes.includes(size)}
                  onChange={(e) => handleFilterChange('sizes', size)}
                  className="mr-1 text-primary-500 focus:ring-primary-500"
                />
                {size}
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Color Filter */}
        <FilterSection
          title="Color"
          isExpanded={expandedSections.color}
          onToggle={() => toggleSection('color')}
        >
          <div className="grid grid-cols-2 gap-2">
            {colors.map(color => (
              <label key={color} className="flex items-center">
                <input
                  type="checkbox"
                  value={color}
                  checked={filters.colors.includes(color)}
                  onChange={(e) => handleFilterChange('colors', color)}
                  className="mr-2 text-primary-500 focus:ring-primary-500"
                />
                {color}
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Brand Filter */}
        <FilterSection
          title="Brand"
          isExpanded={expandedSections.brand}
          onToggle={() => toggleSection('brand')}
        >
          <div className="space-y-2">
            {brands.map(brand => (
              <label key={brand} className="flex items-center">
                <input
                  type="checkbox"
                  value={brand}
                  checked={filters.brands.includes(brand)}
                  onChange={(e) => handleFilterChange('brands', brand)}
                  className="mr-2 text-primary-500 focus:ring-primary-500"
                />
                {brand}
              </label>
            ))}
          </div>
        </FilterSection>
      </div>
    </>
  )
}

export default Filters
