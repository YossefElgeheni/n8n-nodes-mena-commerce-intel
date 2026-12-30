import type { INodeType, INodeTypeDescription } from 'n8n-workflow';

export class MenaCommerceIntel implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'MENA Commerce Intel',
		name: 'menaCommerceIntel',
		icon: 'file:menaCommerce.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["resource"] + ": " + $parameter["operation"]}}',
		description:
			'Live Salla/Zid/Shopify pricing & BNPL audit, Saudi MOJ real estate district valuations (152+ districts), and GCC merchant KYB trust scoring.',
		defaults: {
			name: 'MENA Commerce Intel',
		},
		inputs: ['main'],
		outputs: ['main'],
		usableAsTool: true,
		credentials: [
			{
				name: 'menaCommerceIntelApi',
				required: true,
			},
		],
		requestDefaults: {
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Store Product & BNPL',
						value: 'storeProduct',
					},
					{
						name: 'Saudi Real Estate',
						value: 'saudiRealEstate',
					},
					{
						name: 'GCC Merchant KYB',
						value: 'merchantKyb',
					},
				],
				default: 'storeProduct',
			},
			// === Store Product Operations ===
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['storeProduct'] } },
				options: [
					{
						name: 'Check Live Product',
						value: 'checkLiveProduct',
						description: 'Extract live price, discount, variants, BNPL gateways, and marketing pixels for a product URL',
						action: 'Check a live product price and BNPL',
						routing: {
							request: {
								method: 'POST',
								baseURL: 'https://elgeheni--salla-zid-store-scraper.apify.actor',
								url: '/v1/product',
								body: {
									url: '={{$parameter["productUrl"]}}',
									defaultCurrency: '={{$parameter["defaultCurrency"]}}',
									detectBnplAndPixels: '={{$parameter["detectBnplAndPixels"]}}',
								},
							},
						},
					},
					{
						name: 'Audit Store BNPL & Pixels',
						value: 'auditStoreBnpl',
						description: 'Audit a storefront for platform, Tabby/Tamara/Mada/Apple Pay, and ad pixels',
						action: 'Audit a store BNPL and pixels',
						routing: {
							request: {
								method: 'POST',
								baseURL: 'https://elgeheni--salla-zid-store-scraper.apify.actor',
								url: '/v1/audit',
								body: {
									url: '={{$parameter["storeUrl"]}}',
								},
							},
						},
					},
				],
				default: 'checkLiveProduct',
			},
			{
				displayName: 'Product URL',
				name: 'productUrl',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'https://example-store.sa/p123456',
				displayOptions: { show: { resource: ['storeProduct'], operation: ['checkLiveProduct'] } },
			},
			{
				displayName: 'Default Currency',
				name: 'defaultCurrency',
				type: 'string',
				default: 'SAR',
				displayOptions: { show: { resource: ['storeProduct'], operation: ['checkLiveProduct'] } },
			},
			{
				displayName: 'Detect BNPL & Pixels',
				name: 'detectBnplAndPixels',
				type: 'boolean',
				default: true,
				displayOptions: { show: { resource: ['storeProduct'], operation: ['checkLiveProduct'] } },
			},
			{
				displayName: 'Store URL',
				name: 'storeUrl',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'https://example-store.sa',
				displayOptions: { show: { resource: ['storeProduct'], operation: ['auditStoreBnpl'] } },
			},
			// === Saudi Real Estate Operations ===
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['saudiRealEstate'] } },
				options: [
					{
						name: 'Get District Valuation',
						value: 'getDistrictValuation',
						description: 'Return median/P25/P75 SAR/sqm, QoQ delta, White Land Tax, and Vision 2030 corridor',
						action: 'Get Saudi district valuation',
						routing: {
							request: {
								method: 'POST',
								baseURL: 'https://elgeheni--saudi-moj-real-estate-transactions.apify.actor',
								url: '/v1/valuation',
								body: {
									city: '={{$parameter["city"]}}',
									district: '={{$parameter["district"]}}',
								},
							},
						},
					},
					{
						name: 'Compare Asking vs Sold',
						value: 'compareAskingVsSold',
						description: 'Compare listing asking price & area against Saudi district median SAR/sqm',
						action: 'Compare asking price vs Saudi district median',
						routing: {
							request: {
								method: 'POST',
								baseURL: 'https://elgeheni--saudi-moj-real-estate-transactions.apify.actor',
								url: '/v1/compare',
								body: {
									city: '={{$parameter["city"]}}',
									district: '={{$parameter["district"]}}',
									askingPriceSar: '={{$parameter["askingPriceSar"]}}',
									areaSqm: '={{$parameter["areaSqm"]}}',
								},
							},
						},
					},
				],
				default: 'getDistrictValuation',
			},
			{
				displayName: 'City (AR or EN)',
				name: 'city',
				type: 'string',
				default: 'Riyadh',
				displayOptions: { show: { resource: ['saudiRealEstate'] } },
			},
			{
				displayName: 'District (AR or EN)',
				name: 'district',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'Al Yasmin / الياسمين',
				displayOptions: { show: { resource: ['saudiRealEstate'] } },
			},
			{
				displayName: 'Asking Price (SAR)',
				name: 'askingPriceSar',
				type: 'number',
				required: true,
				default: 2000000,
				displayOptions: { show: { resource: ['saudiRealEstate'], operation: ['compareAskingVsSold'] } },
			},
			{
				displayName: 'Area (sqm)',
				name: 'areaSqm',
				type: 'number',
				required: true,
				default: 350,
				displayOptions: { show: { resource: ['saudiRealEstate'], operation: ['compareAskingVsSold'] } },
			},
			// === GCC Merchant KYB Operations ===
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['merchantKyb'] } },
				options: [
					{
						name: 'Verify Merchant KYB',
						value: 'verifyMerchantKyb',
						description: 'Verify SBC certificate, CR/700, ZATCA VAT, UAE TRN, BNPL, TLS SSL & MX DNS',
						action: 'Verify GCC merchant KYB trust score',
						routing: {
							request: {
								method: 'POST',
								baseURL: 'https://elgeheni--gcc-merchant-kyb-verifier.apify.actor',
								url: '/v1/verify',
								body: {
									url: '={{$parameter["merchantUrl"]}}',
								},
							},
						},
					},
				],
				default: 'verifyMerchantKyb',
			},
			{
				displayName: 'Merchant Store URL',
				name: 'merchantUrl',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'https://example-store.sa',
				displayOptions: { show: { resource: ['merchantKyb'], operation: ['verifyMerchantKyb'] } },
			},
		],
	};
}
