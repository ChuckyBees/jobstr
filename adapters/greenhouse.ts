export interface Step {
  selector: string;
  action: 'fill' | 'click';
  value?: string;
}

export function greenhouseSteps(): Step[] {
  return [
    { selector: '#first_name', action: 'fill', value: 'Jane' },
    { selector: '#last_name', action: 'fill', value: 'Doe' }
  ];
}
