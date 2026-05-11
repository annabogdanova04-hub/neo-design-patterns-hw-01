import { Reader } from '../models/Reader';
import { Copy } from '../models/Copy';

export class BorrowService {
  borrow(reader: Reader, copy: Copy): boolean {
    if (!copy.isCopyAvailable()) {
      console.log(`Copy of "${copy.book.title}" is not available.`);
      return false;
    }

    copy.setAvailable(false);
    reader.addBorrowedCopy(copy);
    return true;
  }

  returnBook(reader: Reader, copy: Copy): void {
    copy.setAvailable(true);
    reader.removeBorrowedCopy(copy);
  }
}