import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class MenaCommerceIntelApi implements ICredentialType {
	name = 'menaCommerceIntelApi';
	displayName = 'MENA Commerce Intel (Apify Token) API';
	documentationUrl = 'https://github.com/YossefElgeheni/n8n-nodes-mena-commerce-intel';
	properties: INodeProperties[] = [
		{
			displayName: 'Apify API Token',
			name: 'apiToken',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description: 'Your personal Apify API token used to call the live MENA Commerce, Saudi Real Estate, and GCC KYB Server Actors.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://elgeheni--salla-zid-store-scraper.apify.actor',
			url: '/health',
			method: 'GET',
		},
	};
}
