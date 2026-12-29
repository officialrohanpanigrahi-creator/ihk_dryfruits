"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import CatalogHeader from "@/components/CatalogHeader";
import CatalogGrid from "@/components/CatalogGrid";
import FooterSection from "@/components/FooterSection";
import {
  IHK_CATALOG_FILTERS,
  IHK_PRODUCTS,
} from "@/lib/ihk-data";

const PAGE_SIZE = 10;

function GalleryContentInner({
  initialCategory,
  initialQuery,
}: {
  initialCategory: string;
  initialQuery: string;
}) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [activeFilter, setActiveFilter] = useState(initialCategory);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return IHK_PRODUCTS.filter((item) => {
      const matchesFilter = !activeFilter || item.category === activeFilter;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.shortNote.toLowerCase().includes(q) ||
        item.originBadge.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const visibleItems = filteredItems.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleFilterChange = (slug: string) => {
    setActiveFilter(slug);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    if (typeof window !== "undefined") {
      document
        .querySelector("[data-testid='ihk-catalog-tabs']")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C140D]">
      <Navbar variant="solid" />
      <main id="ihk-main-content" className="-mt-[1px]">
        <CatalogHeader
          title="Curated Dry Fruits & Superfoods"
          searchPlaceholder="Search almonds, W180 cashews, Medjool dates, seeds, berries..."
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          onSearchSubmit={() => setCurrentPage(1)}
          filters={IHK_CATALOG_FILTERS}
          activeFilter={activeFilter}
          onFilterChange={handleFilterChange}
        />
        <CatalogGrid
          items={visibleItems}
          filterKey={`${activeFilter}::${searchQuery.trim()}`}
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </main>
      <FooterSection />
    </div>
  );
}

function GalleryContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "";
  const initialQuery = searchParams.get("q") ?? "";

  return (
    <GalleryContentInner
      key={`${initialCategory}::${initialQuery}`}
      initialCategory={initialCategory}
      initialQuery={initialQuery}
    />
  );
}

export default function GalleryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF7F2]" />}>
      <GalleryContent />
    </Suspense>
  );
}
