import { AbstractBook } from './AbstractBook';
import { Author } from './Author';
import { Copy } from './Copy';
import { Reader } from './Reader';

export class Library {
  private _books: AbstractBook[] = [];
  private _authors: Author[] = [];
  private _copies: Copy[] = [];
  private _readers: Reader[] = [];

  addBook(book: AbstractBook): void {
    this._books.push(book);
  }

  addAuthor(author: Author): void {
    this._authors.push(author);
  }

  addCopy(copy: Copy): void {
    this._copies.push(copy);
  }

  addReader(reader: Reader): void {
    this._readers.push(reader);
  }

  getAvailableCopies(): Copy[] {
    return this._copies.filter((copy) => copy.isCopyAvailable());
  }

  findBooksByAuthor(authorName: string): AbstractBook[] {
    return this._books.filter((book) => {
      if ('author' in book) {
        const b = book as { author: Author };
        return b.author.name === authorName;
      }
      return false;
    });
  }
}