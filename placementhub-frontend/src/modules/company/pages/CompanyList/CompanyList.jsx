import React, { useState, useEffect, useCallback, useMemo } from 'react';
import companyService from '../../../../services/companyService';
import CompanyCard from '../../components/CompanyCard/CompanyCard';
import CompanySearch, { PACKAGES } from '../../components/CompanySearch/CompanySearch';
import Pagination from '../../../../components/Pagination/Pagination';
import EmptyState from '../../../../components/EmptyState/EmptyState';
import { Building2 } from 'lucide-react';
import './CompanyList.css';

const ITEMS_PER_PAGE = 6;

const CompanyListSkeleton = () => (
  <div className="company-grid">
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} className="company-card-skeleton">
        <div className="skeleton-box" style={{ height: '4px', borderRadius: '0' }}></div>
        <div className="company-card-skeleton__body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="skeleton-box" style={{ width: '52px', height: '52px', borderRadius: '10px' }}></div>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <div className="skeleton-box" style={{ width: '55px', height: '20px', borderRadius: '9999px' }}></div>
              <div className="skeleton-box" style={{ width: '55px', height: '20px', borderRadius: '9999px' }}></div>
            </div>
          </div>
          <div>
            <div className="skeleton-box" style={{ height: '20px', width: '60%', marginBottom: '6px', borderRadius: '6px' }}></div>
            <div className="skeleton-box" style={{ height: '13px', width: '80%', borderRadius: '4px' }}></div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {[1, 2, 3].map((n) => (
              <div key={n} className="skeleton-box" style={{ height: '13px', width: `${60 + n * 8}%`, borderRadius: '4px' }}></div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
            {[1, 2, 3].map((n) => (
              <div key={n} className="skeleton-box" style={{ height: '20px', width: '40px', borderRadius: '4px' }}></div>
            ))}
          </div>
          <div className="skeleton-box" style={{ height: '1px', margin: '4px 0', opacity: 0.5 }}></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div className="skeleton-box" style={{ height: '13px', width: '35%', borderRadius: '4px' }}></div>
            <div className="skeleton-box" style={{ height: '13px', width: '20%', borderRadius: '4px' }}></div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

const CompanyList = () => {
  const [allCompanies, setAllCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    search: '',
    type: 'All',
    status: 'All',
    branch: 'All',
    package: 'All',
  });

  // Fetch all companies on initial mount
  useEffect(() => {
    const fetchCompanies = async () => {
      setLoading(true);
      try {
        const data = await companyService.getAll();
        setAllCompanies(data);
      } catch (err) {
        console.error('Failed to load companies:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCompanies();
  }, []);

  // Client-side filter & search
  const filteredCompanies = useMemo(() => {
    return allCompanies.filter((c) => {
      const q = filters.search.toLowerCase();
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q);
      const matchesType   = filters.type   === 'All' || c.type   === filters.type;
      const matchesStatus = filters.status === 'All' || c.status === filters.status;

      // Branch filter: company must list the selected branch
      const matchesBranch =
        filters.branch === 'All' ||
        (Array.isArray(c.branches) && c.branches.includes(filters.branch));

      // Package filter: parse numeric LPA from e.g. "45 LPA"
      const pkgConf = PACKAGES.find((p) => p.value === filters.package);
      let matchesPackage = true;
      if (pkgConf && pkgConf.value !== 'All') {
        const numeric = parseFloat(String(c.package).replace(/[^0-9.]/g, ''));
        matchesPackage = !isNaN(numeric) && numeric >= pkgConf.min && numeric < pkgConf.max;
      }

      return matchesSearch && matchesType && matchesStatus && matchesBranch && matchesPackage;
    });
  }, [allCompanies, filters]);

  // Reset to page 1 whenever filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  // Paginated slice
  const totalPages = Math.ceil(filteredCompanies.length / ITEMS_PER_PAGE);
  const paginatedCompanies = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredCompanies.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredCompanies, currentPage]);

  const handleFilterChange = useCallback((partial) => {
    setFilters((prev) => ({ ...prev, ...partial }));
  }, []);

  return (
    <div className="company-list-page animate-fade-in">
      {/* Page Header */}
      <header className="company-list-header">
        <div className="company-list-header__text">
          <div className="company-list-header__icon">
            <Building2 size={28} />
          </div>
          <div>
            <h1 className="company-list-header__title">Company Explorer</h1>
            <p className="company-list-header__subtitle">
              Discover placement drives, eligibility criteria and hiring processes.
            </p>
          </div>
        </div>

        {/* Summary chips */}
        <div className="company-list-summary-chips">
          {[
            { label: 'Total', value: allCompanies.length, color: 'chip-total' },
            {
              label: 'Active',
              value: allCompanies.filter((c) => c.status === 'Active').length,
              color: 'chip-active',
            },
            {
              label: 'Upcoming',
              value: allCompanies.filter((c) => c.status === 'Upcoming').length,
              color: 'chip-upcoming',
            },
            {
              label: 'Product',
              value: allCompanies.filter((c) => c.type === 'Product').length,
              color: 'chip-product',
            },
          ].map(({ label, value, color }) => (
            <div key={label} className={`summary-chip ${color}`}>
              <span className="summary-chip__value">{value}</span>
              <span className="summary-chip__label">{label}</span>
            </div>
          ))}
        </div>
      </header>

      {/* Search & Filter Bar */}
      <CompanySearch
        filters={filters}
        onFilterChange={handleFilterChange}
        resultCount={filteredCompanies.length}
        totalCount={allCompanies.length}
      />

      {/* Grid / Skeleton / Empty */}
      {loading ? (
        <CompanyListSkeleton />
      ) : filteredCompanies.length === 0 ? (
        <EmptyState
          title="No Companies Found"
          description="Try adjusting your search or filter to find placement drives."
          icon={<Building2 size={48} />}
          action={
            <button
              className="btn btn-outline btn-md"
              onClick={() => setFilters({ search: '', type: 'All', status: 'All', branch: 'All', package: 'All' })}
            >
              Clear Filters
            </button>
          }
        />
      ) : (
        <>
          <div className="company-grid">
            {paginatedCompanies.map((company, idx) => (
              <div
                key={company.id}
                className="company-grid__item"
                style={{ animationDelay: `${idx * 60}ms` }}
              >
                <CompanyCard company={company} />
              </div>
            ))}
          </div>

          <div className="company-list-footer">
            <p className="company-list-page-info">
              Page {currentPage} of {totalPages}
            </p>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default CompanyList;
