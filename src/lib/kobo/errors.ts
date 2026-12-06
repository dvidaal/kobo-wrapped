export class InvalidKoboDatabaseError extends Error {
  constructor() {
    super('This file does not look like a Kobo database.')
    this.name = 'InvalidKoboDatabaseError'
  }
}

export class EmptyLibraryError extends Error {
  constructor() {
    super('No books were found in this database.')
    this.name = 'EmptyLibraryError'
  }
}
