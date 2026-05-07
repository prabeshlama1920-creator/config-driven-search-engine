export type FilterConfig =  
  | { type: 'search'; key: string; placeholder?: string }
  | { type: 'dropdown'; key: string; label: string; options: any[] }
  | { type: 'range'; key: string; label: string }
  | { type: 'date'; key: string }
  | { type: 'sort'; key: string; options: any[] };