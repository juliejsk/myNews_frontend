

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {isInHiddenState} from '../reducers/hiddenArticles'; 
import { addBookmark, removeBookmark } from '../reducers/bookmarks';
import Image from 'next/image';
import styles from '../styles/Article.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookmark, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

function Article(props) {
	const dispatch = useDispatch();
	const user = useSelector((state) => state.user.value);
    const [isItVisible , setIsItVisible] = useState (true)

    const handleFaEyeSlashClick = () => {
		dispatch(isInHiddenState())
		setIsItVisible(!isItVisible)
	}


    const handleBookmarkClick = () => {
		if (!user.token) {
			return;
		}

		fetch(`https://my-news-backend-opal.vercel.app/users/canBookmark/${user.token}`)
			.then(response => response.json())
			.then(data => {
				if (data.result && data.canBookmark) {
					if (props.isBookmarked ) {
						dispatch(removeBookmark(props));
					} else {
						dispatch(addBookmark(props));
					}
				}
			});
	}

	let iconStyle = {};
	if (props.isBookmarked) {
		iconStyle = { 'color': '#E9BE59' };
	}

	

	return (
	
		<div> 

		{ isItVisible ? (<> <div className={styles.articles}><div className={styles.articleHeader}>
			<h3>{props.title}</h3>
			<FontAwesomeIcon onClick={() => handleBookmarkClick()} icon={faBookmark} style={iconStyle} className={styles.bookmarkIcon} />
			<FontAwesomeIcon onClick={() => handleFaEyeSlashClick()} icon={faEyeSlash} className={styles.faEyesIcon} />
		</div>
		<h4 style={{ textAlign: "right" }}>- {props.author}</h4>
		<div className={styles.divider}></div>
		<Image src={props.urlToImage} alt={props.title} width={600} height={314} />
		<p>{props.description}</p> </div> </>  ) : (<div>
		</div> ) }

		


	</div>
	);
}

export default Article;

