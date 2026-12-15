export const PROJECT_TYPES = [
	{ value: 'web-app', label: 'Custom web app' },
	{ value: 'workflow-automation', label: 'Workflow automation' },
	{ value: 'internal-tool', label: 'Internal tool' },
	{ value: 'not-sure', label: 'Not sure yet' }
] as const;

export const BUDGETS = [
	{ value: 'not-sure', label: 'Not sure yet' },
	{ value: 'under-200000', label: 'Under ₹2,00,000' },
	{ value: '200000-500000', label: '₹2,00,000 – ₹5,00,000' },
	{ value: '500000-1250000', label: '₹5,00,000 – ₹12,50,000' },
	{ value: '1250000-plus', label: '₹12,50,000+' }
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number]['value'];
export type Budget = (typeof BUDGETS)[number]['value'];

export const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
	'web-app': 'Custom web app',
	'workflow-automation': 'Workflow automation',
	'internal-tool': 'Internal tool',
	'not-sure': 'Not sure yet'
};

export const BUDGET_LABELS: Record<Budget, string> = {
	'not-sure': 'Not sure yet',
	'under-200000': 'Under ₹2,00,000',
	'200000-500000': '₹2,00,000 – ₹5,00,000',
	'500000-1250000': '₹5,00,000 – ₹12,50,000',
	'1250000-plus': '₹12,50,000+'
};

export function isProjectType(value: string): value is ProjectType {
	return PROJECT_TYPES.some((option) => option.value === value);
}

export function isBudget(value: string): value is Budget {
	return BUDGETS.some((option) => option.value === value);
}
