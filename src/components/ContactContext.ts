import { createContext } from 'react'
import type { Contact } from '../data/contact'
import { site } from '../data/site'

export const ContactContext = createContext<Contact>(site)
