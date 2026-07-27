import React from "react";
import PropTypes from "prop-types";
import clsx from "clsx";
import css from "./Button.module.css";

export default class Button extends React.Component {
  static propTypes = {
    name: PropTypes.string,
    orange: PropTypes.bool,
    wide: PropTypes.bool,
    clickHandler: PropTypes.func,
  };

  handleClick = () => {
    this.props.clickHandler(this.props.name);
  };

  render() {
    // The stylesheet's own class names are unchanged, so the base
    // class is still hyphenated and has to be read with bracket
    // access. The two modifiers are single words and read cleanly as
    // properties.
    const className = clsx(css["component-button"], {
      [css.orange]: this.props.orange,
      [css.wide]: this.props.wide,
    });

    return (
      <div className={className}>
        <button onClick={this.handleClick}>{this.props.name}</button>
      </div>
    );
  }
}
