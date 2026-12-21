import { Link } from '@tanstack/react-router';
import type { CharacterQuery } from '../types/character';

interface PaginationProps {
  currentPage: number;
  pageCount: number;
  search: string;
}

export function Pagination({ currentPage, pageCount, search }: PaginationProps) {
  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);

  return (
    <nav aria-label="Character pagination" className="pagination">
      {currentPage > 1 ? (
        <Link search={{ page: currentPage - 1, search } satisfies CharacterQuery} to="/characters">
          Previous
        </Link>
      ) : (
        <span aria-disabled="true">Previous</span>
      )}
      <ol className="pagination__pages">
        {pages.map((page) => (
          <li key={page}>
            {page === currentPage ? (
              <span aria-current="page">{page}</span>
            ) : (
              <Link search={{ page, search } satisfies CharacterQuery} to="/characters">
                {page}
              </Link>
            )}
          </li>
        ))}
      </ol>
      {currentPage < pageCount ? (
        <Link search={{ page: currentPage + 1, search } satisfies CharacterQuery} to="/characters">
          Next
        </Link>
      ) : (
        <span aria-disabled="true">Next</span>
      )}
    </nav>
  );
}
