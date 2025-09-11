export interface Step {
  selector: string;
  action: 'fill' | 'click';
  value?: string;
}

export function workdaySteps(): Step[] {
  return [
    { selector: 'input[name="givenName"]', action: 'fill', value: 'Jane' },
    { selector: 'input[name="familyName"]', action: 'fill', value: 'Doe' }
  ];
}
