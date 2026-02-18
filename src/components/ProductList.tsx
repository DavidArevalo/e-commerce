import { ProductCard } from "./ProductCard";
import CustomLoader from "./ui/custon-loader";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useMemo, useState } from "react";
import { useDebounce } from "../hooks/useDebounce";
import { AnimatePresence, motion } from "motion/react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Cart } from "./Cart";
import { useStore } from "@/hooks/useStore";

export const ProductList = () => {
  const { products, categories, loading, error } = useStore();

  const [currentPage, setCurrentPage] = useState(1);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 500);
  const itemsPerPage = 5;

  const sortOptions = [
    { label: "Menor precio", value: "price-asc" },
    { label: "Mayor precio", value: "price-desc" }
  ]

  const filteredProducts = useMemo(() => {
    setCurrentPage(1);

    let result = [...products];

    // Filtrar por categoría
    if (selectedCategories.length > 0) {
      result = result.filter((product) =>
        selectedCategories.includes(product.category)
      );
    }

    // Filtrar por búsqueda
    if (debouncedSearchQuery) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
      );
    }

    // Ordenar por precio
    if (sortOrder === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategories, products, debouncedSearchQuery, sortOrder]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <p className="text-2xl font-bold">Lista de productos</p>
      </div>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <Field orientation="horizontal" className="mb-6">
        <Input
          id="search-input"
          name="search-input"
          type="search"
          placeholder="Buscar..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Button>Buscar</Button>
      </Field>
      <div>
        {
          loading ? <CustomLoader /> : (
            <div className="mx-auto px-4 pb-8">
              <div className="flex flex-col md:flex-row gap-8">
                <aside className="hidden md:block w-64 shrink-0 sticky top-4 self-start max-h-[calc(100vh-2rem)] overflow-y-auto">
                  <div className="p-4 rounded-xl border bg-card">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                      <SlidersHorizontal className="w-5 h-5" /> Filtros
                    </h3>
                    <div className="space-y-6">
                      <Accordion
                        type="multiple"
                        className="max-w-lg"
                        defaultValue={["categories"]}
                      >
                        <AccordionItem value="categories">
                          <AccordionTrigger className="font-semibold mb-3">Categorías</AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-2">
                              {categories.map((cat) => (
                                <div key={cat} className="flex items-center space-x-2">
                                  <Checkbox
                                    id={`cat-${cat}`}
                                    checked={selectedCategories.includes(cat)}
                                    onCheckedChange={() => handleCategoryChange(cat)}
                                  />
                                  <Label
                                    htmlFor={`cat-${cat}`}
                                    className="text-sm font-normal cursor-pointer capitalize"
                                  >
                                    {cat}
                                  </Label>
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  </div>
                </aside>

                <main className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-6">
                    <h1 className="text-xl font-bold">Catálogo Completo ({currentItems.length})</h1>
                    <Select value={sortOrder} onValueChange={setSortOrder}>
                      <SelectTrigger className="w-full max-w-48">
                        <SelectValue placeholder="Ordenar por" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Opciones</SelectLabel>
                          {sortOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>

                  <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                      {currentItems.map((product) => (
                        <motion.div
                          key={product.id}
                          layout
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ProductCard {...product} />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>

                  <Pagination className="flex justify-center items-center mt-12 mb-8">
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            if (currentPage > 1) setCurrentPage(prev => prev - 1);
                          }}
                          className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                        />
                      </PaginationItem>
                      {Array.from({ length: totalPages }).map((_, index) => {
                        const page = index + 1;
                        return (
                          <PaginationItem key={page}>
                            <PaginationLink
                              href="#"
                              isActive={page === currentPage}
                              onClick={(e) => {
                                e.preventDefault();
                                setCurrentPage(page);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                            >
                              {page}
                            </PaginationLink>
                          </PaginationItem>
                        );
                      })}

                      <PaginationItem>
                        <PaginationNext
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
                          }}
                          className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </main>
              </div>
            </div>
          )
        }
      </div>
    </>
  );
};