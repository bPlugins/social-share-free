import { getBackgroundCSS, getBorderCSS, getIconCSS, getShadowCSS } from '../../../../bpl-tools/utils/getCSS';

import { sanitizeCSSValue, sanitizeColor, sanitizeIcon, sanitizeBackground, sanitizeBorder, sanitizeShadow } from '../../utils/sanitizeCSS';

const Style = ({ attributes, id }) => {
	const { socials, alignment, background, size, padding, margin, border, shadow,
		direction = '', transform = '', hoverBorder = {}, gap = '', hoverBackground = {}, positionType, isBackend, hoverIconColor = "", positionOption = {} } = attributes;

	const { top, bottom, left, right } = positionOption || {};

	// Every style value is validated before it reaches the <style> element (CSS injection fix).
	const safeBackground = sanitizeBackground(background);
	const safeHoverBackground = sanitizeBackground(hoverBackground);
	const safeBorder = sanitizeBorder(border);
	const safeHoverBorder = sanitizeBorder(hoverBorder);
	const safeShadow = sanitizeShadow(shadow);
	const safeSocials = Array.isArray(socials) ? socials : [];

	// On the front end the id is read from the page, where a contributor can write any id in HTML.
	// Escaped, it can only select an element, never add CSS rules.
	const mainSl = `#${CSS.escape(id)}`;
	const UlSl = `${mainSl} ul.bssbSocialShare`;
	const IconSl = `${mainSl} ul.bssbSocialShare li i:hover`;
	const liSl = `${mainSl} ul.bssbSocialShare li.bssb-icon`;
	const hoverliSl = `${mainSl} ul.bssbSocialShare li.bssb-icon:hover`;
	const labelSl = `${mainSl} ul.bssbSocialShare li p`;
	const IconHoverSl = `${mainSl} ul.bssbSocialShare li:hover`;

	return <>
		<style dangerouslySetInnerHTML={{
			__html: `
			${mainSl}{
				text-align: ${sanitizeCSSValue(alignment)};
			}
			
			${liSl}{
				width: calc( ${sanitizeCSSValue(size)} + ${sanitizeCSSValue(padding)} + ${sanitizeCSSValue(padding)} );
			}

			${liSl}{
				font-size: ${sanitizeCSSValue(size)};
				${getBackgroundCSS(safeBackground)}
				height: calc( ${sanitizeCSSValue(size)} + ${sanitizeCSSValue(padding)} + ${sanitizeCSSValue(padding)} );
				${getBorderCSS(safeBorder)}
				box-shadow: ${getShadowCSS(safeShadow)};
			}
			${hoverliSl}{
			    ${getBackgroundCSS(safeHoverBackground)};
				${getBorderCSS(safeHoverBorder)}
			}
            ${UlSl}{
			   flex-direction: ${sanitizeCSSValue(direction)};
			   row-gap: ${sanitizeCSSValue(gap)};
			}
			${IconSl}{
			  color: ${sanitizeColor(hoverIconColor)} !important;  
			}
			${!isBackend ? `		
				${UlSl}{
			        ${positionType == 'absolute' || positionType == 'fixed' ? `
					    position: ${sanitizeCSSValue(positionType)};
		                top: ${sanitizeCSSValue(top || 'auto')};
		                left: ${sanitizeCSSValue(left || 'auto')};
		                right: ${sanitizeCSSValue(right || 'auto')};
		                bottom: ${sanitizeCSSValue(bottom || 'auto')};
					}
					` :
						`
					position : ${sanitizeCSSValue(positionType)} ;
			        `}
			       }
					` : ``

				}
			
			${IconHoverSl}{
			  transform: translateY(-${sanitizeCSSValue(transform)});
			}
			${direction == 'row' ? `
				${liSl}{
				  margin: 0 calc( ${sanitizeCSSValue(margin)} / 2 );
			    }
				` : `
                ${liSl}{
				  margin: calc( ${sanitizeCSSValue(margin)} / 2 ) 0;
			    }
			`}
			
			${liSl} img{
				width: ${sanitizeCSSValue(size)};
			}
			`.replace(/\s+/g, ' ')
		}} />

		<style>
			{safeSocials.map((item, index) => `
		     	${labelSl}{
			       ${getIconCSS(sanitizeIcon(item?.icon))}
				   padding: 0px 15px 0px 0px;
			    }
				${liSl}-${index} i{
					${getIconCSS(sanitizeIcon(item?.icon))}
					font-size: inherit;
				}`.replace(/\s+/g, ' ')
			)}
		</style>
	</>
}
export default Style;